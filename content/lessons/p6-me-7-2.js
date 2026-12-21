(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Order the data first." });
  const sorted = a => [...a].sort((x, y) => x - y);
  const med = a => { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const MED = d => M(`Median of ${d.join(", ")}…`, med(d), [mean(d) === med(d) ? med(d) + 2 : mean(d), d[Math.floor(d.length / 2)] === med(d) ? med(d) - 1 : d[Math.floor(d.length / 2)]], `Ordered: ${sorted(d).join(", ")}.`);
  const R = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Definition." });
  registerLesson({
    id: "p6-me-7-2",
    lang: "en",
    title: "Exploring Median, Mode, and Outliers",
    intro: "The middle value, the most popular value, and the strange value far away from the rest! Let's find the median and mode and see how outliers affect the mean and median.",
    sections: [
      {
        icon: "🎯", h: "Median",
        html: `<p>The <b>median</b> is the <b>middle value</b> after ordering the data.</p>
        <ul>
          <li>Odd count: 3, 5, 7, 9, 11 → median <b>7</b>.</li>
          <li>Even count: 2, 4, 6, 8 → median = (4 + 6) ÷ 2 = <b>5</b>.</li>
        </ul>`
      },
      {
        icon: "🏆", h: "Mode",
        html: `<p>The <b>mode</b> is the value that appears <b>most often</b>. 2, 3, 3, 5, 7 → mode 3. A data set can have <b>no mode</b> (1, 2, 3) or <b>more than one mode</b> (1, 1, 4, 4). The mode can also be used with categorical data (most popular colour).</p>`
      },
      {
        icon: "🚩", h: "Outliers",
        html: `<p>An <b>outlier</b> is a value much larger or smaller than the others. Data: 10, 12, 11, 13, <b>50</b>.</p>
        <ul>
          <li>Mean with 50: 96 ÷ 5 = 19.2 • without 50: 46 ÷ 4 = 11.5 → the mean changes a lot.</li>
          <li>Median with 50: 12 • without: 11.5 → the median barely changes.</li>
        </ul>
        <div class="tip">💡 When there are outliers, the <b>median</b> describes the center better than the mean.</div>`
      }
    ],
    terms: [
      { t: "median", d: "the middle value of ordered data." },
      { t: "mode", d: "the value that appears most often." },
      { t: "outlier", d: "a value far from the other values." },
      { t: "measures of center", d: "mean, median, mode." }
    ],
    levels: [
      { name: "Concepts", questions: [
        R("The median is…", "the middle value of ordered data", ["the most common value", "sum ÷ count", "max − min"]),
        R("The mode is…", "the most common value", ["the middle value", "the average", "the range"]),
        R("An outlier is…", "a value far from the others", ["the mode", "the median", "the first value"]),
        R("Before finding the median we must…", "order the data", ["add the data", "remove the mode", "double the data"]),
        R("With an even number of values, the median is…", "the mean of the two middle values", ["the larger middle value", "the mode", "the first value"]),
        R("Which measure can be used with categorical data?", "mode", ["mean", "median", "range"]),
        R("Which measure is least affected by an outlier?", "median", ["mean", "range", "sum"]),
        { q: "A data set can have more than one mode.", t: true, e: "e.g. 1, 1, 4, 4." },
        { q: "Every data set has a mode.", t: false, e: "1, 2, 3 has none." },
        { q: "The median is always one of the data values.", t: false, e: "Even counts." }
      ]},
      { name: "Median (odd)", questions: [MED([3, 5, 7, 9, 11]), MED([8, 2, 6]), MED([12, 15, 10, 20, 18]), MED([1, 9, 4, 7, 3, 8, 5]), MED([21, 25, 23]), MED([40, 10, 30, 20, 50]), MED([6, 6, 7, 9, 10]), MED([100, 3, 4]), MED([2, 8, 8, 9, 15]), MED([13, 11, 12, 15, 14, 16, 10])] },
      { name: "Median (even)", questions: [MED([2, 4, 6, 8]), MED([10, 20, 30, 40]), MED([3, 7, 5, 9]), MED([1, 2, 3, 4, 5, 6]), MED([12, 18]), MED([5, 5, 7, 9]), MED([15, 11, 13, 17]), MED([4, 8, 6, 2, 10, 12]), MED([20, 25, 30, 33]), MED([1, 1, 2, 8])] },
      { name: "Mode", questions: [
        R("Mode of 2, 3, 3, 5, 7…", "3", ["2", "5", "no mode"]),
        R("Mode of 1, 2, 3, 4…", "no mode", ["1", "4", "2.5"]),
        R("Mode of 1, 1, 4, 4, 6…", "1 and 4", ["1 only", "4 only", "no mode"]),
        R("Mode of 9, 8, 9, 7, 9, 8…", "9", ["8", "7", "no mode"]),
        R("Mode of 5, 5, 5, 5…", "5", ["no mode", "4", "20"]),
        R("Mode of red, blue, red, green…", "red", ["blue", "green", "no mode"]),
        R("Mode of 10, 20, 20, 30, 30, 30…", "30", ["20", "10", "20 and 30"]),
        R("Mode of 0, 1, 0, 2, 3…", "0", ["1", "2", "no mode"]),
        R("Mode of 12, 15, 15, 12, 18…", "12 and 15", ["15 only", "12 only", "no mode"]),
        R("Mode of shoe sizes 37, 38, 38, 39, 40, 38…", "38", ["37", "39", "40"])
      ]},
      { name: "Outliers", questions: [
        R("Outlier in 10, 12, 11, 13, 50…", "50", ["10", "13", "no outlier"]),
        R("Outlier in 2, 45, 47, 48, 50…", "2", ["50", "45", "no outlier"]),
        R("Outlier in 5, 6, 7, 6, 5…", "no outlier", ["7", "5", "6"]),
        R("Outlier in 100, 102, 98, 250, 101…", "250", ["98", "100", "no outlier"]),
        M("10, 12, 11, 13, 50: mean with the outlier…", 19.2, [12, 11.5]),
        M("…mean without the outlier…", 11.5, [19.2, 12]),
        M("…median with the outlier…", 12, [11.5, 19.2]),
        M("…median without the outlier…", 11.5, [12, 19.2]),
        R("…which changed more when removing 50?", "the mean", ["the median", "neither", "both equally"]),
        { q: "An outlier pulls the mean toward it.", t: true, e: "Effect." }
      ]},
      { name: "All three", questions: [
        M("Data 2, 3, 3, 4, 8. Mean…", 4, [3, 5]),
        M("Data 2, 3, 3, 4, 8. Median…", 3, [4, 8]),
        M("Data 2, 3, 3, 4, 8. Mode…", 3, [4, 2]),
        M("Data 5, 7, 7, 8, 13. Mean…", 8, [7, 40]),
        M("Data 5, 7, 7, 8, 13. Median…", 7, [8, 13]),
        M("Data 1, 4, 4, 5, 6. Mean…", 4, [5, 20]),
        M("Data 1, 4, 4, 5, 6. Median…", 4, [5, 6]),
        M("Data 10, 20, 20, 30, 70. Mean…", 30, [20, 150]),
        M("Data 10, 20, 20, 30, 70. Median…", 20, [30, 70]),
        R("For 10, 20, 20, 30, 70, which measure best shows a typical value?", "median (20)", ["mean (30)", "max (70)", "range (60)"])
      ]},
      { name: "Which measure?", questions: [
        R("Most popular ice-cream flavour…", "mode", ["mean", "median", "range"]),
        R("Typical house price when a few houses are very expensive…", "median", ["mean", "mode only", "max"]),
        R("Average test score of a class with no extreme scores…", "mean", ["mode", "range", "min"]),
        R("The most common shoe size to stock in a shop…", "mode", ["mean", "median", "range"]),
        R("Typical salary in a company with one very high salary…", "median", ["mean", "max", "sum"]),
        R("Fair share of sweets…", "mean", ["mode", "median", "range"]),
        R("Middle height of students lined up from short to tall…", "median", ["mode", "range", "max"]),
        R("Favourite colour in the class…", "mode", ["mean", "median", "range"]),
        { q: "The mean is the best measure when there are big outliers.", t: false, e: "Median is better." },
        { q: "The mode is the only measure for categorical data.", t: true, e: "Fact." }
      ]},
      { name: "Missing values", questions: [
        M("Data 3, 5, x, 9, 11 (ordered), median 7. x = ?", 7, [6, 8]),
        M("Data 2, 4, x, 10 (ordered), median 5. x = ?", 6, [5, 8]),
        M("Mode of 4, 6, 6, x, 9 is 6, and x ≠ 6; x could be…", 8, [6, 4]),
        M("Data 1, 3, 5, 7, x has mean 5. x = ?", 9, [5, 25]),
        M("Data 2, 2, 5, 9, 9. Remove one value so that 9 is the only mode. Remove…", 2, [9, 5]),
        M("Median of 1, 2, 3, ..., 9…", 5, [4.5, 6]),
        M("Median of 1, 2, 3, ..., 10…", 5.5, [5, 6]),
        M("Median of 10 values is the mean of the 5th and … values.", 6, [4, 10]),
        M("Median of 11 values is the … value.", 6, [5, 11]),
        { q: "Adding a very large value to data usually changes the median a little.", t: true, e: "Resistant." }
      ]},
      { name: "True or false", questions: [
        { q: "Median of 3, 1, 2 is 1.", t: false, e: "Order: 1, 2, 3 → 2." },
        { q: "Mode of 4, 4, 5 is 4.", t: true, e: "Most often." },
        { q: "Median of 2, 4, 6, 8 is 5.", t: true, e: "(4 + 6) ÷ 2." },
        { q: "Data 7, 8, 9 has mode 8.", t: false, e: "No mode." },
        { q: "The mean, median and mode can all be equal.", t: true, e: "e.g. 4, 5, 5, 6." },
        { q: "Outliers affect the median more than the mean.", t: false, e: "The mean more." },
        { q: "A value of 1,000 in data 5, 6, 7, 8 is an outlier.", t: true, e: "Far away." },
        { q: "The median divides the data into two equal halves.", t: true, e: "Middle." },
        { q: "The mode must be a number.", t: false, e: "Can be a category." },
        { q: "To find the median, we can use unordered data.", t: false, e: "Order first." }
      ]},
      { name: "Challenge", questions: [
        M("Data 4, 5, 5, 6, 30. Mean − median…", 5, [0, 25]),
        M("Five numbers have median 10 and mode 12. If they are 6, 8, 10, 12, 12, their mean…", 9.6, [10, 12]),
        { q: "Which set has mean = median = mode = 5?", o: ["4, 5, 5, 6", "5, 6, 7", "1, 5, 9", "3, 5, 5, 9"], e: "All 5." },
        { q: "Which set has no mode?", o: ["2, 4, 6, 8", "2, 2, 4", "3, 3, 3", "1, 1, 2, 2"], e: "All different." },
        { q: "Which set has two modes?", o: ["1, 1, 3, 3, 5", "1, 2, 3", "4, 4, 4, 5", "6, 7, 8"], e: "1 and 3." },
        { q: "Ali's scores: 90, 92, 88, 30. Which best describes his usual score?", o: ["median (89)", "mean (75)", "min (30)", "range (62)"], e: "Outlier 30." },
        R("Odd one out: mean, median, mode, range", "range", ["mean", "median", "mode"], "Range measures spread."),
        R("Odd one out (data 3, 3, 4, 6, 9): mode 3, median 4, mean 5, outlier 3", "outlier 3", ["mode 3", "median 4", "mean 5"], "3 is not an outlier."),
        { q: "If we remove an outlier that is very large, the mean…", o: ["decreases", "increases", "stays the same", "doubles"], e: "Effect." },
        { q: "Best summary of the lesson…", o: ["The median is the middle of ordered data, the mode is the most frequent value, and outliers change the mean more than the median", "The mode is the middle value", "Outliers don't affect the mean", "The median needs no ordering"], e: "Summary." }
      ]}
    ]
  });
})();
