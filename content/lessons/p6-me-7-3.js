(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Range = maximum − minimum." });
  const rng = a => Math.max(...a) - Math.min(...a);
  const RNG = d => M(`Range of ${d.join(", ")}…`, rng(d), [Math.max(...d), Math.max(...d) + Math.min(...d)], `${Math.max(...d)} − ${Math.min(...d)}.`);
  const R = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Definition." });
  registerLesson({
    id: "p6-me-7-3",
    lang: "en",
    title: "Exploring the Range",
    intro: "Two classes have the same mean score, but in one class all scores are close together and in the other they are spread out. How do we measure that spread? With the range!",
    sections: [
      {
        icon: "↔️", h: "The range",
        html: `<p><b>Range = maximum value − minimum value.</b></p>
        <p><b>Example:</b> 12, 7, 20, 15, 9 → max 20, min 7 → range = <b>13</b>.</p>
        <p>The range is a <b>measure of variability (spread)</b>: it tells how spread out the data are, not where the center is.</p>`
      },
      {
        icon: "🔍", h: "Comparing data sets",
        html: `<ul>
          <li>Class A: 70, 72, 75, 78, 80 → mean 75, range 10 (scores close together).</li>
          <li>Class B: 50, 60, 75, 90, 100 → mean 75, range 50 (scores spread out).</li>
        </ul>
        <p>Same center, different spread! A <b>small range</b> means the data are <b>consistent</b>.</p>
        <div class="tip">⚠️ The range uses only two values, so one outlier can make it very large.</div>`
      }
    ],
    terms: [
      { t: "range", d: "maximum − minimum." },
      { t: "maximum", d: "the greatest value." },
      { t: "minimum", d: "the least value." },
      { t: "variability (spread)", d: "how much the data values differ from each other." },
      { t: "consistent", d: "values close together; small range." }
    ],
    levels: [
      { name: "Concepts", questions: [
        R("Range = …", "maximum − minimum", ["maximum + minimum", "sum ÷ count", "the middle value"]),
        R("The range is a measure of…", "spread (variability)", ["center", "frequency", "the mode"]),
        R("A small range means the data are…", "close together", ["spread out", "all zero", "wrong"]),
        R("A large range means the data are…", "spread out", ["close together", "equal", "negative"]),
        R("To find the range you need…", "the greatest and least values", ["all values added", "the middle value", "the mode"]),
        R("Which is a measure of variability?", "range", ["mean", "median", "mode"]),
        { q: "The range can be 0.", t: true, e: "When all values are equal." },
        { q: "The range can be negative.", t: false, e: "Max ≥ min." },
        { q: "One outlier can change the range a lot.", t: true, e: "Uses extremes." },
        { q: "Two data sets with the same mean always have the same range.", t: false, e: "Spread can differ." }
      ]},
      { name: "Range 1", questions: [RNG([12, 7, 20, 15, 9]), RNG([3, 8, 5]), RNG([10, 20, 30, 40]), RNG([5, 5, 5]), RNG([1, 9]), RNG([14, 22, 18, 11]), RNG([30, 45, 25, 50]), RNG([6, 2, 9, 4, 7]), RNG([100, 150, 125]), RNG([0, 8, 3, 5])] },
      { name: "Range 2", questions: [RNG([48, 52, 50, 47, 55]), RNG([2.5, 4, 3.5]), RNG([17, 13, 19, 21, 15]), RNG([60, 85, 70, 95, 75]), RNG([7, 7, 8, 7]), RNG([11, 35, 23]), RNG([120, 90, 105, 80]), RNG([36, 37, 38, 39]), RNG([1, 4, 9, 16, 25]), RNG([200, 50, 125, 175])] },
      { name: "Max & min", questions: [
        M("Maximum of 12, 7, 20, 15, 9…", 20, [7, 13]),
        M("Minimum of 12, 7, 20, 15, 9…", 7, [20, 9]),
        M("Maximum of 48, 52, 50, 47, 55…", 55, [47, 52]),
        M("Minimum of 48, 52, 50, 47, 55…", 47, [55, 48]),
        M("Range 10, minimum 5. Maximum…", 15, [5, 50]),
        M("Range 12, maximum 30. Minimum…", 18, [42, 12]),
        M("Range 25, minimum 40. Maximum…", 65, [15, 25]),
        M("Range 8, maximum 8. Minimum…", 0, [16, 8]),
        M("Range 0, one value is 6. Maximum…", 6, [0, 12]),
        M("Range 7, minimum 3.5. Maximum…", 10.5, [3.5, 7])
      ]},
      { name: "Compare spread", questions: [
        R("Class A range 10, class B range 50. Which is more consistent?", "A", ["B", "same", "cannot tell"]),
        R("Team X scores: 2, 3, 2, 3. Team Y: 0, 5, 1, 4. More spread out?", "Y", ["X", "same", "neither"]),
        R("Set P: 70, 72, 75, 78, 80; Set Q: 50, 60, 75, 90, 100. Same…", "mean", ["range", "maximum", "minimum"]),
        M("Set P: 70, 72, 75, 78, 80. Range…", 10, [80, 75]),
        M("Set Q: 50, 60, 75, 90, 100. Range…", 50, [100, 75]),
        R("Temperatures in city A range 5°, city B range 20°. More stable weather?", "A", ["B", "same", "cannot tell"]),
        R("Runner 1 times: 12, 12, 13; runner 2: 10, 14, 15. More consistent?", "runner 1", ["runner 2", "same", "neither"]),
        M("Runner 2 times 10, 14, 15. Range…", 5, [15, 10]),
        M("Runner 1 times 12, 12, 13. Range…", 1, [13, 12]),
        { q: "The data set with the smaller range is less spread out.", t: true, e: "Meaning." }
      ]},
      { name: "Outliers & range", questions: [
        M("Data 10, 12, 11, 13. Range…", 3, [13, 10]),
        M("Data 10, 12, 11, 13, 50. Range…", 40, [3, 50]),
        R("Adding the outlier 50 to 10, 12, 11, 13 made the range…", "much larger", ["smaller", "the same", "zero"]),
        M("Data 2, 45, 47, 48, 50. Range…", 48, [5, 50]),
        M("Data 45, 47, 48, 50 (outlier 2 removed). Range…", 5, [48, 50]),
        R("Which measure is most affected by one outlier?", "range", ["median", "mode", "none"]),
        R("Which values does the range use?", "only the max and the min", ["all values", "the middle values", "the most common"]),
        { q: "Removing an outlier can make the range smaller.", t: true, e: "Effect." },
        { q: "The range describes the whole data set perfectly.", t: false, e: "Only two values." },
        { q: "Adding a value between the min and max does not change the range.", t: true, e: "Extremes unchanged." }
      ]},
      { name: "Effect of changes", questions: [
        R("Add 5 to every value. The range…", "stays the same", ["increases by 5", "doubles", "becomes 5"]),
        R("Double every value. The range…", "doubles", ["stays the same", "increases by 2", "halves"]),
        M("Data 4, 9, 6 → add 10 to each. New range…", 5, [15, 10]),
        M("Data 4, 9, 6 → double each. New range…", 10, [5, 18]),
        M("Data 3, 8, 5 → add the value 20. New range…", 17, [5, 20]),
        M("Data 3, 8, 5 → add the value 6. New range…", 5, [3, 6]),
        M("Data 3, 8, 5 → add the value 1. New range…", 7, [5, 8]),
        M("Data 3, 8, 5 → remove 8. New range…", 2, [5, 3]),
        { q: "Adding a value greater than the max increases the range.", t: true, e: "New max." },
        { q: "Adding a value less than the min decreases the range.", t: false, e: "It increases." }
      ]},
      { name: "Center or spread?", questions: [
        R("Mean is a measure of…", "center", ["spread", "both", "neither"]),
        R("Range is a measure of…", "spread", ["center", "both", "neither"]),
        R("Median is a measure of…", "center", ["spread", "frequency", "neither"]),
        R("To describe a typical value use…", "mean or median", ["range", "max only", "min only"]),
        R("To describe how varied the data are use…", "range", ["mode", "mean", "median"]),
        R("Odd one out: mean, median, mode, range", "range", ["mean", "median", "mode"], "Spread."),
        R("IQR and range both measure…", "spread", ["center", "the mode", "the sum"]),
        { q: "A complete description of data gives both center and spread.", t: true, e: "Summary." },
        { q: "The range tells us the typical value.", t: false, e: "It's spread." },
        { q: "Two sets with equal ranges can have different means.", t: true, e: "e.g. 1,3 and 11,13." }
      ]},
      { name: "Real world", questions: [
        M("Daily temperatures: 18, 25, 22, 30, 20. Range…", 12, [30, 18]),
        M("Prices of shirts: 150, 220, 180, 300 pounds. Range…", 150, [300, 220]),
        M("Heights (cm): 135, 142, 150, 138, 147. Range…", 15, [150, 135]),
        M("Test scores: 65, 92, 78, 88, 70. Range…", 27, [92, 65]),
        M("Goals per match: 0, 3, 1, 2, 5. Range…", 5, [3, 2]),
        M("Ages of family: 8, 12, 38, 40, 65. Range…", 57, [65, 8]),
        M("Daily sales: 40, 55, 38, 61, 47 items. Range…", 23, [61, 38]),
        M("Rainfall (mm): 0, 12, 4, 7. Range…", 12, [0, 4]),
        R("A factory wants bottles with nearly equal volume. It wants a…", "small range", ["large range", "large mean", "zero mean"]),
        R("Coach chooses the most consistent player. He looks for the…", "smallest range", ["largest range", "largest max", "smallest min"])
      ]},
      { name: "Challenge", questions: [
        M("Data 5, 9, x, 12 with x the smallest value; range 10. x = ?", 2, [22, 7]),
        M("Data 5, 9, x, 12 with x the largest value; range 10. x = ?", 15, [22, 10]),
        M("Five values have mean 6 and range 0. Each value is…", 6, [0, 30]),
        M("Range of the whole numbers from 1 to 20…", 19, [20, 21]),
        M("Range of the even numbers 2, 4, …, 30…", 28, [30, 15]),
        { q: "Which set has the greatest range?", o: ["1, 2, 30", "10, 20, 30", "5, 15, 25", "28, 29, 30"], e: "29." },
        { q: "Which set has range 0?", o: ["4, 4, 4", "0, 1, 2", "0, 4", "4, 0, 4"], e: "All equal." },
        { q: "Which set has range 6 and mean 5?", o: ["2, 5, 8", "5, 6, 7", "1, 7, 8", "0, 6, 9"], e: "Range 6, mean 5." },
        { q: "Odd one out (range 8): 2, 10 / 1, 5, 9 / 3, 11, 6 / 4, 8, 10", o: ["4, 8, 10", "2, 10", "1, 5, 9", "3, 11, 6"], e: "Range 6." },
        { q: "Best summary of the lesson…", o: ["Range = max − min; it measures spread, a small range means consistent data, and outliers can make it large", "Range is a measure of center", "Range = sum ÷ count", "Outliers never affect the range"], e: "Summary." }
      ]}
    ]
  });
})();
