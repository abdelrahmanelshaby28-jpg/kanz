(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Mean = sum ÷ number of values." });
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const sum = a => a.reduce((x, y) => x + y, 0);
  const MEAN = d => M(`Mean of ${d.join(", ")}…`, mean(d), [sum(d), mean(d) + 1], `${sum(d)} ÷ ${d.length}.`);
  const SUM = d => M(`Sum of ${d.join(", ")}…`, sum(d), [sum(d) + 10, d.length], "Add all values.");
  registerLesson({
    id: "p6-me-7-1",
    lang: "en",
    title: "Interpreting the Arithmetic Mean",
    intro: "If five friends share all their sweets equally, how many does each get? That «fair share» is the mean! Let's calculate it and understand it as a balance point.",
    sections: [
      {
        icon: "⚖️", h: "The mean (average)",
        html: `<p><b>Mean = sum of all values ÷ number of values.</b></p>
        <p><b>Example:</b> 4, 7, 5, 8, 6 → sum = 30 → 30 ÷ 5 = <b>6</b>.</p>
        <ul>
          <li><b>Fair share:</b> if everyone had the same amount, each would have 6.</li>
          <li><b>Balance point:</b> the distances above the mean equal the distances below it: (7−6)+(8−6) = (6−4)+(6−5) = 3.</li>
        </ul>`
      },
      {
        icon: "🔄", h: "Working backwards",
        html: `<p>Sum = mean × number of values.</p>
        <p>The mean of 4 test scores is 80. Three scores are 75, 82, 90. Missing score: 4 × 80 = 320 → 320 − 247 = <b>73</b>.</p>
        <div class="tip">⚠️ The mean can be a decimal, and it does not have to be one of the data values. An outlier (a very large or small value) can change the mean a lot.</div>`
      }
    ],
    terms: [
      { t: "mean", d: "sum of the values ÷ number of values." },
      { t: "average", d: "another word for mean." },
      { t: "fair share", d: "what each would get if shared equally." },
      { t: "balance point", d: "the mean balances distances above and below it." },
      { t: "measure of center", d: "a single value describing the middle of data (mean, median)." }
    ],
    levels: [
      { name: "Concepts", questions: [
        { q: "Mean = …", o: ["sum ÷ number of values", "max − min", "the middle value", "the most common value"], e: "Definition." },
        { q: "Another word for mean…", o: ["average", "range", "mode", "median"], e: "Vocabulary." },
        { q: "The mean is a measure of…", o: ["center", "spread", "frequency", "shape only"], e: "Type." },
        { q: "The mean as a fair share means…", o: ["the value each would get if shared equally", "the largest value", "the first value", "half of the total"], e: "Meaning." },
        { q: "The mean must be one of the data values.", t: false, e: "e.g. mean of 1, 2 is 1.5." },
        { q: "The mean can be a decimal.", t: true, e: "Fact." },
        { q: "An outlier can change the mean a lot.", t: true, e: "Fact." },
        { q: "Sum = mean × number of values.", t: true, e: "Rearrange." },
        { q: "If all values are equal, the mean equals that value.", t: true, e: "e.g. 5, 5, 5 → 5." },
        { q: "The mean is always the biggest value.", t: false, e: "Between min and max." }
      ]},
      { name: "Find the sum", questions: [SUM([4, 7, 5, 8, 6]), SUM([10, 20, 30]), SUM([3, 3, 4, 6]), SUM([12, 15, 18, 15]), SUM([1, 2, 3, 4, 5, 6]), SUM([25, 30, 35, 40]), SUM([7, 9, 11]), SUM([50, 60, 70, 80, 90]), SUM([2.5, 3.5, 4]), SUM([100, 0, 50])] },
      { name: "Mean 1", questions: [MEAN([4, 7, 5, 8, 6]), MEAN([10, 20, 30]), MEAN([3, 3, 4, 6]), MEAN([12, 15, 18, 15]), MEAN([2, 4, 6, 8]), MEAN([5, 5, 5, 5, 5]), MEAN([1, 2, 3, 4, 5, 6]), MEAN([7, 9, 11]), MEAN([25, 30, 35, 40]), MEAN([0, 10])] },
      { name: "Mean 2", questions: [MEAN([50, 60, 70, 80, 90]), MEAN([1, 2]), MEAN([8, 12, 10, 14, 6]), MEAN([100, 0, 50]), MEAN([3, 7, 8]), MEAN([9, 11, 13, 15]), MEAN([20, 22, 24, 26, 28]), MEAN([4, 4, 7]), MEAN([1.5, 2.5, 3.5]), MEAN([90, 85, 95, 80])] },
      { name: "Missing value", questions: [
        M("Mean of 4 scores is 80. Three are 75, 82, 90. Missing score…", 73, [80, 247]),
        M("Mean of 3 numbers is 10. Two are 8 and 12. The third…", 10, [30, 20]),
        M("Mean of 5 numbers is 6. Their sum…", 30, [11, 6]),
        M("Mean of 4 numbers is 15. Their sum…", 60, [19, 15]),
        M("Mean of 2, 5, x is 5. x = ?", 8, [5, 15]),
        M("Mean of 10, 20, x, 30 is 20. x = ?", 20, [80, 60]),
        M("Mean of 6 values is 7. Five of them sum to 35. The sixth…", 7, [42, 6]),
        M("Mean of x and 18 is 15. x = ?", 12, [30, 33]),
        M("Mean of 3, 4, 5, x is 5. x = ?", 8, [20, 5]),
        M("Mean of 7 numbers is 9. Sum…", 63, [16, 9])
      ]},
      { name: "Fair share", questions: [
        M("5 friends have 3, 6, 4, 2, 5 sweets. If shared equally, each gets…", 4, [20, 5]),
        M("4 boxes hold 10, 14, 12, 8 pens. Equal share per box…", 11, [44, 12]),
        M("3 children saved 20, 35, 26 pounds. Fair share…", 27, [81, 26]),
        M("6 bags weigh 2, 3, 4, 3, 5, 1 kg. Mean weight…", 3, [18, 4]),
        M("Rain over 4 days: 0, 5, 3, 4 mm. Mean daily rain…", 3, [12, 4]),
        M("A team scored 2, 0, 3, 1, 4 goals. Mean goals per match…", 2, [10, 3]),
        M("Hours of sleep: 8, 9, 7, 8. Mean…", 8, [32, 9]),
        M("Temperatures: 20, 24, 22, 26, 18. Mean…", 22, [110, 24]),
        M("Prices: 15, 25, 20. Mean price…", 20, [60, 25]),
        M("Books read: 2, 4, 3, 5, 6. Mean…", 4, [20, 5])
      ]},
      { name: "Effect of changes", questions: [
        { q: "Data 4, 6, 8 (mean 6). Add 10 to every value → new mean…", o: ["16", "6", "10", "60"], e: "+10." },
        { q: "Data 4, 6, 8 (mean 6). Double every value → new mean…", o: ["12", "6", "8", "24"], e: "×2." },
        { q: "Adding a value equal to the mean…", o: ["keeps the mean the same", "raises the mean", "lowers the mean", "doubles it"], e: "Balance." },
        { q: "Adding a value greater than the mean…", o: ["raises the mean", "lowers the mean", "keeps it", "makes it 0"], e: "Pulls up." },
        { q: "Adding a value less than the mean…", o: ["lowers the mean", "raises the mean", "keeps it", "doubles it"], e: "Pulls down." },
        M("Data 2, 4, 6 → add 100. New mean…", 28, [4, 112]),
        M("Data 10, 10, 10 → add 30. New mean…", 15, [10, 60]),
        M("Data 5, 7, 9 → remove 9. New mean…", 6, [7, 12]),
        { q: "One very large value (outlier) pulls the mean toward it.", t: true, e: "Effect." },
        { q: "Changing one value never changes the mean.", t: false, e: "It usually does." }
      ]},
      { name: "Balance point", questions: [
        { q: "Data 4, 7, 5, 8, 6 (mean 6). Total distance above the mean…", o: ["3", "2", "6", "30"], e: "1 + 2." },
        { q: "…total distance below the mean…", o: ["3", "2", "6", "5"], e: "2 + 1." },
        { q: "At the mean, distances above and below are…", o: ["equal", "different", "always 0", "doubled"], e: "Balance." },
        M("Data 2, 6, 10 (mean 6). Distance of 2 from the mean…", 4, [2, 6]),
        M("Data 1, 5, 6 (mean 4). Distance of 6 from the mean…", 2, [1, 3]),
        M("Data 3, 5, 10 (mean 6). Distance above the mean in total…", 4, [3, 2]),
        { q: "If the distances above the mean are 5 in total, below are…", o: ["5", "0", "10", "2.5"], e: "Balance." },
        { q: "Which number balances 2 and 8?", o: ["5", "6", "4", "10"], e: "Mean." },
        { q: "Which number balances 10, 20 and 30?", o: ["20", "15", "25", "60"], e: "Mean." },
        { q: "The mean is the balance point of the data.", t: true, e: "Meaning." }
      ]},
      { name: "Real world", questions: [
        M("Ali's test scores: 70, 85, 90, 75. Mean…", 80, [320, 85]),
        M("…what score on a 5th test makes the mean 82?", 90, [82, 410]),
        M("A car travels 240 km in 4 hours. Mean speed (km/h)…", 60, [244, 236]),
        M("Mona read 150 pages in 5 days. Mean pages per day…", 30, [155, 145]),
        M("A class of 25 raised 500 pounds. Mean per student…", 20, [525, 475]),
        M("Daily steps: 6,000; 8,000; 7,000. Mean…", 7000, [21000, 8000]),
        M("Goals in 6 matches total 12. Mean per match…", 2, [18, 6]),
        { q: "Team A mean 75, team B mean 82. Which team did better on average?", o: ["B", "A", "same", "cannot tell"], e: "Higher mean." },
        { q: "Salaries 3,000, 3,200, 3,100 and the boss 30,000. The mean is…", o: ["much higher than most salaries", "a typical salary", "the smallest salary", "exactly 3,100"], e: "Outlier effect." },
        { q: "The mean is a good summary when there are no extreme values.", t: true, e: "Use." }
      ]},
      { name: "Challenge", questions: [
        M("Mean of the first 10 whole numbers 1–10…", 5.5, [5, 55]),
        M("Mean of two numbers is 9 and one is 4. The other…", 14, [5, 18]),
        M("Mean of 5 numbers is 8. One number (12) is removed. New mean of 4…", 7, [8, 28]),
        M("Group A: 3 students, mean 10. Group B: 2 students, mean 15. Mean of all 5…", 12, [12.5, 25]),
        M("Mean of 4, 8, x, 12 equals x. x = ?", 8, [24, 6]),
        { q: "Which set has mean 5?", o: ["2, 5, 8", "5, 6, 7", "1, 2, 3", "5, 10"], e: "15 ÷ 3." },
        { q: "Which set has the greatest mean?", o: ["8, 9, 10", "1, 10, 10", "5, 5, 5", "2, 4, 12"], e: "9." },
        { q: "Odd one out (mean 6): 6,6,6 / 4,6,8 / 1,6,11 / 2,6,7", o: ["2,6,7", "6,6,6", "4,6,8", "1,6,11"], e: "Mean 5." },
        { q: "If every value increases by 3, the mean…", o: ["increases by 3", "stays the same", "triples", "decreases by 3"], e: "Shift." },
        { q: "Best summary of the lesson…", o: ["The mean is sum ÷ number of values — a fair share and balance point; sum = mean × count", "The mean is the middle value", "The mean is max − min", "Outliers never affect the mean"], e: "Summary." }
      ]}
    ]
  });
})();
