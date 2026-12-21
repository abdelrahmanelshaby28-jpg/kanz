(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Read the histogram / table." });
  const R = (q, right, wrongs, e) => ({ q, o: [right].concat(wrongs), e: e || "Histogram rules." });
  const hist = (labels, freqs, title) => {
    const W = 420 / labels.length, max = Math.max(...freqs);
    const bars = freqs.map((f, i) => `<rect x="${40 + i * W}" y="${210 - f * 180 / max}" width="${W}" height="${f * 180 / max}" fill="#7c5cff" stroke="#fff" stroke-width="2"/><text x="${40 + i * W + W / 2}" y="${202 - f * 180 / max}" font-size="13">${f}</text><text x="${40 + i * W + W / 2}" y="228" font-size="11">${labels[i]}</text>`).join("");
    return `<div class="diagram"><svg viewBox="0 0 480 240" role="img" aria-label="${title}"><g font-family="Cairo, sans-serif" text-anchor="middle" font-weight="700">${bars}</g><path d="M40 210H460M40 210V20" stroke="#6f6787" stroke-width="2"/></svg></div>`;
  };
  registerLesson({
    id: "p6-me-6-2",
    lang: "en",
    title: "Exploring the Histogram",
    intro: "When we have lots of numerical data, we group it into intervals and draw a histogram — bars that touch each other! Let's build and read histograms.",
    sections: [
      {
        icon: "📊", h: "What is a histogram?",
        html: `<p>A <b>histogram</b> shows the <b>frequency</b> of numerical data grouped in <b>equal intervals</b>. The bars <b>touch</b> because the intervals are continuous.</p>
        <p><b>Example:</b> minutes 20 students spent reading:</p>
        <div class="table-wrap"><table>
          <tr><th>Minutes</th><td>0–9</td><td>10–19</td><td>20–29</td><td>30–39</td><td>40–49</td></tr>
          <tr><th>Frequency</th><td>2</td><td>5</td><td>7</td><td>4</td><td>2</td></tr>
        </table></div>` + hist(["0–9", "10–19", "20–29", "30–39", "40–49"], [2, 5, 7, 4, 2], "reading histogram") + ``
      },
      {
        icon: "⚖️", h: "Histogram vs bar graph",
        html: `<div class="table-wrap"><table>
          <tr><th>Histogram</th><th>Bar graph</th></tr>
          <tr><td>numerical data in intervals</td><td>categorical data</td></tr>
          <tr><td>bars touch</td><td>bars have gaps</td></tr>
          <tr><td>e.g. heights 130–139, 140–149…</td><td>e.g. favourite colours</td></tr>
        </table></div>
        <div class="tip">💡 Steps: choose equal intervals → make a frequency table → draw bars with heights equal to the frequencies → label axes and add a title.</div>`
      }
    ],
    terms: [
      { t: "histogram", d: "a graph of numerical data grouped in equal intervals; bars touch." },
      { t: "interval", d: "a range of values, e.g. 10–19." },
      { t: "frequency", d: "how many values fall in an interval." },
      { t: "bar graph", d: "a graph for categorical data; bars have gaps." }
    ],
    levels: [
      { name: "Concepts", questions: [
        R("A histogram is used for…", "numerical data grouped in intervals", ["categorical data", "one value", "equations"]),
        R("In a histogram, the bars…", "touch each other", ["have gaps", "are circles", "are lines"]),
        R("In a bar graph, the bars…", "have gaps", ["touch", "are always equal", "are curved"]),
        R("The intervals in a histogram should be…", "equal in width", ["random", "decreasing", "only odd numbers"]),
        R("The height of each bar shows the…", "frequency", ["interval width", "colour", "total"]),
        R("Favourite colours are best shown in a…", "bar graph", ["histogram", "box plot", "number line"]),
        R("Heights of 30 students are best shown in a…", "histogram", ["bar graph of colours", "pie of names", "tally only"]),
        { q: "The horizontal axis of a histogram shows the intervals.", t: true, e: "Rule." },
        { q: "Histograms can have gaps between bars for intervals with data.", t: false, e: "They touch." },
        { q: "A histogram needs a title and labeled axes.", t: true, e: "Rule." }
      ]},
      { name: "Read the reading histogram", questions: [
        M("Frequency of 20–29 minutes…", 7, [5, 4]),
        M("Frequency of 0–9 minutes…", 2, [5, 0]),
        M("Total number of students…", 20, [18, 5]),
        R("Interval with the most students…", "20–29", ["10–19", "30–39", "40–49"]),
        M("Students who read at least 30 minutes…", 6, [4, 13]),
        M("Students who read less than 20 minutes…", 7, [5, 2]),
        M("How many more read 20–29 than 30–39?", 3, [11, 4]),
        R("Interval width…", "10 minutes", ["5 minutes", "9 minutes", "20 minutes"]),
        R("The two intervals with the same frequency…", "0–9 and 40–49", ["10–19 and 30–39", "20–29 and 10–19", "none"]),
        { q: "Most students read between 10 and 39 minutes.", t: true, e: "5 + 7 + 4 = 16 of 20." }
      ]},
      { name: "Build a frequency table", questions: [
        M("Data: 12, 15, 18, 21, 24, 25, 27, 31. Frequency in 10–19…", 3, [2, 4]),
        M("…frequency in 20–29…", 4, [3, 5]),
        M("…frequency in 30–39…", 1, [0, 2]),
        M("Data: 5, 8, 11, 13, 14, 19, 22, 24. Frequency in 10–19 (interval)…", 4, [3, 5]),
        M("…frequency in 0–9…", 2, [1, 3]),
        M("Ages: 11, 11, 12, 13, 13, 13, 14, 15. Frequency in 11–12…", 3, [2, 4]),
        M("…in 13–14…", 4, [3, 5]),
        M("Scores: 45, 52, 58, 61, 67, 69, 73, 88. Frequency in 60–69…", 3, [2, 4]),
        M("…in 50–59…", 2, [1, 3]),
        M("…in 80–89…", 1, [0, 2])
      ]},
      { name: "Choose intervals", questions: [
        R("Good intervals for test scores 0–100…", "0–9, 10–19, 20–29, …", ["0–5, 6–30, 31–100", "0–50, 51–52, 53–100", "random"]),
        R("Data from 140 to 179 cm with width 10 → intervals…", "140–149, 150–159, 160–169, 170–179", ["140–160, 161–179", "140–145, 146–179", "140–179"]),
        R("Which interval set has a mistake?", "0–9, 10–19, 15–24", ["0–9, 10–19, 20–29", "20–24, 25–29, 30–34", "1–5, 6–10, 11–15"]),
        M("Data range 0 to 49 with width 10. Number of intervals…", 5, [4, 10]),
        M("Data range 100 to 159 with width 20. Number of intervals…", 3, [6, 4]),
        R("Intervals must not…", "overlap", ["be equal", "start at a number", "have labels"]),
        R("The value 20 belongs to the interval…", "20–29", ["10–20", "10–19", "19–20"]),
        R("The value 39 belongs to…", "30–39", ["40–49", "39–49", "20–39"]),
        { q: "Every data value must fall in exactly one interval.", t: true, e: "Rule." },
        { q: "Intervals 10–20 and 20–30 are a good choice.", t: false, e: "20 would be in both." }
      ]},
      { name: "Height histogram", questions: [
        M("Heights: 130–139 (3), 140–149 (8), 150–159 (10), 160–169 (4). Total students…", 25, [10, 22]),
        R("…most common interval…", "150–159", ["140–149", "130–139", "160–169"]),
        M("…students shorter than 150 cm…", 11, [8, 14]),
        M("…students at least 150 cm…", 14, [10, 4]),
        M("…difference between the tallest and smallest bar…", 7, [6, 10]),
        R("…fraction of students in 160–169…", "4/25", ["4/10", "1/4", "25/4"]),
        M("…percent of students in 150–159…", 40, [10, 25]),
        R("…which interval has the fewest students?", "130–139", ["160–169", "140–149", "150–159"]),
        R("…can we know the exact height of the tallest student?", "No, only the interval", ["Yes, 169 cm", "Yes, 160 cm", "Yes, 170 cm"]),
        { q: "A histogram shows exact individual values.", t: false, e: "Only groups." }
      ]},
      { name: "Shape of data", questions: [
        R("A histogram with the highest bars in the middle is…", "symmetric (bell-shaped)", ["skewed right", "skewed left", "flat"]),
        R("A histogram with a long tail on the right is…", "skewed right", ["skewed left", "symmetric", "flat"]),
        R("A histogram with a long tail on the left is…", "skewed left", ["skewed right", "symmetric", "flat"]),
        R("All bars nearly the same height means…", "uniform (flat) distribution", ["symmetric peak", "skewed", "no data"]),
        R("A gap in a histogram means…", "no data values in that interval", ["an error always", "maximum value", "the mean"]),
        R("A cluster means…", "many data values close together", ["no data", "one value", "an outlier"]),
        R("An outlier is…", "a value far from the others", ["the most common value", "the middle value", "the average"]),
        R("The reading histogram (2, 5, 7, 4, 2) is…", "roughly symmetric", ["skewed left", "skewed right", "flat"]),
        { q: "The shape of a histogram helps describe the data.", t: true, e: "Shape." },
        { q: "Skewed right means most data is on the right.", t: false, e: "Most on the left, tail on the right." }
      ]},
      { name: "Compare graphs", questions: [
        R("Which graph has touching bars?", "histogram", ["bar graph", "both", "neither"]),
        R("Which graph shows categories like «cat, dog, fish»?", "bar graph", ["histogram", "box plot", "line graph only"]),
        R("Number of goals per match (0, 1, 2, …) grouped 0–1, 2–3, … →", "histogram", ["bar graph of names", "pie of colours", "none"]),
        R("Favourite season →", "bar graph", ["histogram", "number line", "coordinate plane"]),
        R("Daily screen time (minutes) of 40 students →", "histogram", ["bar graph of names", "tally only", "none"]),
        R("Which axis shows frequency in a histogram?", "vertical axis", ["horizontal axis", "both", "none"]),
        R("Which axis shows intervals?", "horizontal axis", ["vertical axis", "both", "none"]),
        R("A bar graph can be drawn horizontally or vertically.", "true", ["false", "only vertically", "only horizontally"]),
        { q: "Both histograms and bar graphs use bars.", t: true, e: "Similarity." },
        { q: "A histogram can show favourite colours.", t: false, e: "Categorical → bar graph." }
      ]},
      { name: "Real world", questions: [
        M("Ages at a park: 0–9 (12), 10–19 (8), 20–29 (5), 30–39 (9), 40–49 (6). Total people…", 40, [35, 12]),
        R("…most common age group…", "0–9", ["30–39", "10–19", "40–49"]),
        M("…people aged 20 or older…", 20, [12, 25]),
        M("…people younger than 20…", 20, [12, 8]),
        R("…percent of people aged 0–9…", "30%", ["12%", "40%", "25%"]),
        M("Waiting times (min): 0–4 (6), 5–9 (10), 10–14 (3), 15–19 (1). Customers…", 20, [19, 10]),
        M("…customers who waited at least 10 minutes…", 4, [3, 13]),
        R("…the shape of the waiting-time histogram…", "skewed right", ["skewed left", "symmetric", "flat"]),
        R("…most common waiting interval…", "5–9", ["0–4", "10–14", "15–19"]),
        { q: "A shop could use this histogram to plan how many cashiers to use.", t: true, e: "Application." }
      ]},
      { name: "True or false", questions: [
        { q: "Histogram intervals must be equal.", t: true, e: "Rule." },
        { q: "Histogram bars have gaps.", t: false, e: "They touch." },
        { q: "The sum of the bar heights is the total number of data values.", t: true, e: "Frequencies." },
        { q: "A histogram can show categorical data.", t: false, e: "Numerical." },
        { q: "The tallest bar shows the most common interval.", t: true, e: "Mode interval." },
        { q: "Intervals can overlap.", t: false, e: "No overlap." },
        { q: "A histogram loses the exact data values.", t: true, e: "Grouped." },
        { q: "The vertical axis shows the frequency.", t: true, e: "Rule." },
        { q: "A histogram needs a title.", t: true, e: "Rule." },
        { q: "An empty interval is drawn as a very tall bar.", t: false, e: "Height 0." }
      ]},
      { name: "Challenge", questions: [
        M("Frequencies 3, x, 6, 2 add to 20. x = ?", 9, [11, 6]),
        M("A histogram has 4 bars of heights 5, 9, 4, 2. Percent in the tallest bar…", 45, [9, 20]),
        R("Data: 9, 10, 19, 20. With intervals 0–9, 10–19, 20–29 the frequencies are…", "1, 2, 1", ["2, 1, 1", "1, 1, 2", "0, 3, 1"]),
        R("Which data set fits a histogram with bars 1, 3, 1 (0–9, 10–19, 20–29)?", "5, 11, 14, 18, 25", ["5, 8, 11, 14, 25", "11, 14, 18, 22, 25", "1, 2, 3, 4, 5"]),
        R("Which statement about the reading histogram is true?", "More than half of the students read 20 minutes or more", ["No one read 0–9 minutes", "The bars have gaps", "40–49 is the most common interval"]),
        M("…number who read 20 minutes or more…", 13, [7, 6]),
        R("Odd one out (histogram data): heights, test scores, ages, favourite food", "favourite food", ["heights", "test scores", "ages"]),
        R("Odd one out (bar graph data): pet type, colour, city, mass", "mass", ["pet type", "colour", "city"]),
        { q: "If we change the interval width, the histogram's shape can change.", t: true, e: "Grouping." },
        { q: "Best summary of the lesson…", o: ["Histograms show numerical data in equal, non-overlapping intervals with touching bars whose heights are frequencies", "Histograms show categories with gaps", "Intervals can overlap", "Bars show exact values"], e: "Summary." }
      ]}
    ]
  });
})();
