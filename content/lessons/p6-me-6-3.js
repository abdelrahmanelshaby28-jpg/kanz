(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Five-number summary." });
  const R = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Box plot." });
  const med = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const halves = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return [s.slice(0, Math.floor(n / 2)), s.slice(Math.ceil(n / 2))]; };
  const five = a => { const s = [...a].sort((x, y) => x - y), [lo, hi] = halves(s); return { min: s[0], q1: med(lo), md: med(s), q3: med(hi), max: s[s.length - 1] }; };
  const D1 = [3, 5, 7, 8, 9, 11, 13], D2 = [2, 4, 6, 8, 10, 12, 14, 16], D3 = [10, 12, 15, 15, 18, 20, 21, 25, 30], D4 = [41, 45, 50, 52, 55, 58, 60, 64, 70, 75], D5 = [1, 3, 3, 4, 6, 7, 9];
  const show = d => d.join(", ");
  const Q = (d, k, label) => { const f = five(d); return M(`Data: ${show(d)}. ${label}`, f[k], [f[k === "q1" ? "md" : "q1"], f[k] + 1]); };
  const IQR = d => { const f = five(d); return M(`Data: ${show(d)}. IQR (Q3 − Q1)…`, f.q3 - f.q1, [f.max - f.min, f.q3]); };
  const box = (f, title) => {
    const X = v => 20 + (v - 0) * 440 / 80;
    return `<div class="diagram"><svg viewBox="0 0 480 110" role="img" aria-label="${title}"><path d="M${X(f.min)} 50H${X(f.q1)}M${X(f.q3)} 50H${X(f.max)}M${X(f.min)} 35V65M${X(f.max)} 35V65" stroke="#6f6787" stroke-width="3"/><rect x="${X(f.q1)}" y="25" width="${X(f.q3) - X(f.q1)}" height="50" fill="#e9e3ff" stroke="#7c5cff" stroke-width="3"/><path d="M${X(f.md)} 25V75" stroke="#e5484d" stroke-width="4"/><g font-family="Cairo, sans-serif" font-size="13" text-anchor="middle" font-weight="700"><text x="${X(f.min)}" y="95">${f.min}</text><text x="${X(f.q1)}" y="95">${f.q1}</text><text x="${X(f.md)}" y="18">${f.md}</text><text x="${X(f.q3)}" y="95">${f.q3}</text><text x="${X(f.max)}" y="95">${f.max}</text></g></svg></div>`;
  };
  registerLesson({
    id: "p6-me-6-3",
    lang: "en",
    title: "Exploring the Box Plot",
    intro: "A box plot squeezes a whole data set into five numbers and one simple picture: a box with two whiskers! Let's find the five-number summary and read box plots.",
    sections: [
      {
        icon: "📦", h: "The five-number summary",
        html: `<ol>
          <li><b>Minimum</b> — the least value.</li>
          <li><b>Lower quartile (Q1)</b> — the median of the lower half.</li>
          <li><b>Median (Q2)</b> — the middle value.</li>
          <li><b>Upper quartile (Q3)</b> — the median of the upper half.</li>
          <li><b>Maximum</b> — the greatest value.</li>
        </ol>
        <p><b>Example:</b> 10, 12, 15, 15, 18, 20, 21, 25, 30 → min 10, median 18, lower half 10, 12, 15, 15 → Q1 = 13.5, upper half 20, 21, 25, 30 → Q3 = 23, max 30.</p>
        <div class="tip">⚠️ When the number of values is odd, the median is not included in either half.</div>`
      },
      {
        icon: "📏", h: "Drawing and reading a box plot",
        html: box(five(D3), "box plot") + `<ul>
          <li>The <b>box</b> goes from Q1 to Q3; a line inside marks the median.</li>
          <li>The <b>whiskers</b> go to the minimum and maximum.</li>
          <li><b>Range</b> = max − min = 20. <b>Interquartile range (IQR)</b> = Q3 − Q1 = 9.5 (the middle 50% of the data).</li>
          <li>Each part (whisker, half-box) holds about <b>25%</b> of the data.</li>
        </ul>`
      }
    ],
    terms: [
      { t: "box plot", d: "a graph of the five-number summary (box and whiskers)." },
      { t: "Q1 (lower quartile)", d: "the median of the lower half of the data." },
      { t: "Q3 (upper quartile)", d: "the median of the upper half of the data." },
      { t: "IQR", d: "interquartile range = Q3 − Q1." },
      { t: "range", d: "maximum − minimum." }
    ],
    levels: [
      { name: "Concepts", questions: [
        R("The five-number summary includes…", "min, Q1, median, Q3, max", ["mean, mode, range, min, max", "Q1, Q2 only", "the five largest values"]),
        R("Q1 is the median of the…", "lower half", ["upper half", "whole data", "first value"]),
        R("Q3 is the median of the…", "upper half", ["lower half", "whole data", "last value"]),
        R("The box in a box plot goes from…", "Q1 to Q3", ["min to max", "min to median", "median to max"]),
        R("The whiskers go to the…", "minimum and maximum", ["Q1 and Q3", "mean", "mode"]),
        R("The line inside the box shows the…", "median", ["mean", "mode", "range"]),
        R("IQR = …", "Q3 − Q1", ["max − min", "Q3 + Q1", "median − Q1"]),
        R("The box contains about … of the data.", "50%", ["25%", "75%", "100%"]),
        { q: "Each whisker contains about 25% of the data.", t: true, e: "Quarters." },
        { q: "The median is always in the exact middle of the box.", t: false, e: "Not always." }
      ]},
      { name: "Data set A", questions: [Q(D1, "min", "Minimum…"), Q(D1, "max", "Maximum…"), Q(D1, "md", "Median…"), Q(D1, "q1", "Q1…"), Q(D1, "q3", "Q3…"), IQR(D1), M(`Data: ${show(D1)}. Range…`, 10, [6, 13]), M(`Data: ${show(D1)}. Number of values…`, 7, [6, 8]), R(`Data: ${show(D1)}. Lower half…`, "3, 5, 7", ["3, 5, 7, 8", "8, 9, 11", "5, 7"]), R(`Data: ${show(D1)}. Upper half…`, "9, 11, 13", ["8, 9, 11, 13", "3, 5, 7", "11, 13"])] },
      { name: "Data set B", questions: [Q(D2, "min", "Minimum…"), Q(D2, "max", "Maximum…"), Q(D2, "md", "Median…"), Q(D2, "q1", "Q1…"), Q(D2, "q3", "Q3…"), IQR(D2), M(`Data: ${show(D2)}. Range…`, 14, [16, 8]), R(`Data: ${show(D2)}. Lower half…`, "2, 4, 6, 8", ["2, 4, 6", "10, 12, 14, 16", "4, 6, 8"]), R("With an even number of values, the median is…", "the mean of the two middle values", ["the larger middle value", "the first value", "not defined"]), { q: "For 8 values, each half has 4 values.", t: true, e: "8 ÷ 2." }] },
      { name: "Data set C", questions: [Q(D3, "min", "Minimum…"), Q(D3, "max", "Maximum…"), Q(D3, "md", "Median…"), Q(D3, "q1", "Q1…"), Q(D3, "q3", "Q3…"), IQR(D3), M(`Data: ${show(D3)}. Range…`, 20, [9.5, 30]), M(`Data: ${show(D3)}. How many values are greater than Q3?`, 2, [3, 4]), M(`Data: ${show(D3)}. How many values are less than the median?`, 4, [5, 3]), { q: "For 9 values, the median (5th value) is not in either half.", t: true, e: "Book method." }] },
      { name: "Data set D", questions: [Q(D4, "min", "Minimum…"), Q(D4, "max", "Maximum…"), Q(D4, "md", "Median…"), Q(D4, "q1", "Q1…"), Q(D4, "q3", "Q3…"), IQR(D4), M(`Data: ${show(D4)}. Range…`, 34, [10, 75]), Q(D5, "md", "Median…"), Q(D5, "q1", "Q1…"), Q(D5, "q3", "Q3…")] },
      { name: "Read a box plot", questions: [
        M("Box plot: min 10, Q1 20, median 25, Q3 35, max 50. Median…", 25, [20, 35]),
        M("…IQR…", 15, [40, 25]),
        M("…range…", 40, [15, 50]),
        R("…about what percent of data is between 20 and 35?", "50%", ["25%", "75%", "100%"]),
        R("…about what percent is below 20?", "25%", ["50%", "75%", "10%"]),
        R("…about what percent is above 25?", "50%", ["25%", "75%", "100%"]),
        R("…about what percent is between 10 and 35?", "75%", ["50%", "25%", "100%"]),
        R("…the longest whisker is on the…", "right (35 to 50)", ["left (10 to 20)", "both equal", "inside the box"]),
        M("…length of the left whisker…", 10, [15, 20]),
        { q: "In a box plot, we can see every data value.", t: false, e: "Only five numbers." }
      ]},
      { name: "Compare box plots", questions: [
        R("Class A median 70, class B median 80. Which class did better in the middle?", "B", ["A", "same", "cannot tell"]),
        R("Class A IQR 10, class B IQR 25. Which class is more consistent?", "A", ["B", "same", "cannot tell"]),
        R("A larger IQR means the middle data is…", "more spread out", ["closer together", "higher", "lower"]),
        R("A smaller box means…", "the middle 50% is close together", ["more spread", "no data", "an error"]),
        R("Box plot X: range 50; box plot Y: range 20. Which data is more spread overall?", "X", ["Y", "same", "cannot tell"]),
        R("Two box plots with the same median can have different…", "spreads", ["medians", "nothing", "middle values"]),
        R("Team 1: Q3 = 60. Team 2: Q1 = 65. Then…", "75% of Team 2 is above 65, higher than 75% of Team 1", ["Team 1 is higher", "equal", "cannot compare"]),
        R("If the median is closer to Q1, the upper part of the box is…", "longer", ["shorter", "equal", "missing"]),
        { q: "Box plots are useful for comparing two data sets.", t: true, e: "Use." },
        { q: "The IQR is affected by one very large outlier as much as the range.", t: false, e: "IQR resists outliers." }
      ]},
      { name: "Missing values", questions: [
        M("Min 4, range 20. Max = ?", 24, [16, 20]),
        M("Q1 12, IQR 8. Q3 = ?", 20, [4, 8]),
        M("Q3 45, IQR 15. Q1 = ?", 30, [60, 15]),
        M("Max 90, range 55. Min = ?", 35, [145, 55]),
        M("Data 2, 4, x, 8, 10 (ordered); median 6. x = ?", 6, [5, 7]),
        M("Data 1, 3, 5, 7 (ordered). Median…", 4, [3, 5], "(3 + 5) ÷ 2."),
        M("Q1 = 15, median 20, Q3 = 28. Distance from Q1 to median…", 5, [8, 13]),
        M("…distance from median to Q3…", 8, [5, 13]),
        M("In a set of 20 values, how many are about in the box?", 10, [5, 15]),
        M("In a set of 40 values, about how many are below Q1?", 10, [20, 30])
      ]},
      { name: "True or false", questions: [
        { q: "The minimum is the first value after sorting.", t: true, e: "Least." },
        { q: "We must order the data before finding quartiles.", t: true, e: "Step 1." },
        { q: "Q2 is the same as the median.", t: true, e: "Middle." },
        { q: "IQR = max − min.", t: false, e: "That's the range." },
        { q: "The range uses only the minimum and maximum.", t: true, e: "Definition." },
        { q: "A box plot shows the mean.", t: false, e: "Median." },
        { q: "Each of the four parts of a box plot has about 25% of the data.", t: true, e: "Quarters." },
        { q: "Q1 is always smaller than or equal to Q3.", t: true, e: "Order." },
        { q: "A box plot can be drawn without a number line.", t: false, e: "Needs a scale." },
        { q: "Longer whiskers mean the extreme values are more spread out.", t: true, e: "Reading." }
      ]},
      { name: "Challenge", questions: [
        M("Data: 5, 7, 8, 12, 15, 18, 20, 21, 22, 30, 31. Median…", 18, [15, 20]),
        M("…Q1…", 8, [7, 12]),
        M("…Q3…", 22, [21, 30]),
        M("…IQR of this data set…", 14, [26, 13]),
        M("…range of this data set…", 26, [14, 31]),
        R("Which data set has the larger IQR: {1, 2, 3, 4, 5} or {1, 5, 9, 13, 17}?", "{1, 5, 9, 13, 17}", ["{1, 2, 3, 4, 5}", "equal", "cannot tell"]),
        R("Adding a very large value to a data set most changes the…", "range (max)", ["Q1", "median a lot", "min"]),
        R("Odd one out: min, Q1, median, mean", "mean", ["min", "Q1", "median"]),
        R("Odd one out: range, IQR, median, max − min", "median", ["range", "IQR", "max − min"]),
        { q: "Best summary of the lesson…", o: ["A box plot shows min, Q1, median, Q3 and max; the box is the middle 50% and IQR = Q3 − Q1", "A box plot shows every value", "IQR = max − min", "The whiskers show the mean"], e: "Summary." }
      ]}
    ]
  });
})();
