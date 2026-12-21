(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const div = (n, d) => ({ q: `${n} ÷ ${d} = ? (quotient)`, o: numOpts(Math.floor(n / d), [Math.floor(n / d) + 10]), e: `${d} × ${Math.floor(n / d)} = ${d * Math.floor(n / d)}, remainder ${n % d}.` });
  const rem = (n, d) => ({ q: `What is the remainder of ${n} ÷ ${d}?`, o: numOpts(n % d, [d - (n % d) || d + 1]), e: `${n} = ${d} × ${Math.floor(n / d)} + ${n % d}.` });
  const isDiv = (n, d) => ({ q: `Is ${n} divisible by ${d}?`, t: n % d === 0, e: `${n} ÷ ${d} leaves remainder ${n % d}.` });
  registerLesson({
    id: "p6-me-1-1",
    lang: "en",
    title: "Using Long Division in the Real World (Divisibility)",
    intro: "Can 24 students be split into equal teams of 5? Long division and divisibility rules tell us quickly! Let's learn the rules for 2, 3, 4, 5, 6, 9 and 10.",
    sections: [
      {
        icon: "➗", h: "Divisibility",
        html: `<p>A number is <b>divisible</b> by another if the <b>remainder</b> of the division is <b>zero</b>.</p>
        <ul><li>15 ÷ 3 = 5 R 0 → 15 is divisible by 3.</li><li>15 ÷ 2 = 7 R 1 → 15 is not divisible by 2.</li></ul>
        <p><b>Parts of division:</b> dividend ÷ divisor = quotient R remainder, and <b>dividend = divisor × quotient + remainder</b>. The remainder is always smaller than the divisor.</p>`
      },
      {
        icon: "📏", h: "Divisibility rules",
        html: `<div class="table-wrap"><table>
          <tr><th>By</th><th>Rule</th><th>Example</th></tr>
          <tr><td>2</td><td>ones digit is even (0, 2, 4, 6, 8)</td><td>346 ✔</td></tr>
          <tr><td>3</td><td>sum of digits is divisible by 3</td><td>471: 4+7+1 = 12 ✔</td></tr>
          <tr><td>4</td><td>the number formed by the last two digits is divisible by 4</td><td>1,316: 16 ✔</td></tr>
          <tr><td>5</td><td>ones digit is 0 or 5</td><td>235 ✔</td></tr>
          <tr><td>6</td><td>divisible by 2 and by 3</td><td>114 ✔</td></tr>
          <tr><td>9</td><td>sum of digits is divisible by 9</td><td>729: 7+2+9 = 18 ✔</td></tr>
          <tr><td>10</td><td>ones digit is 0</td><td>480 ✔</td></tr>
        </table></div>
        <div class="tip">💡 Every number divisible by 9 is also divisible by 3. Every number divisible by 10 is also divisible by 2 and 5.</div>`
      },
      {
        icon: "🧮", h: "Long division in real life",
        html: `<p><b>Example:</b> 158 pencils are packed in boxes of 12. How many full boxes? 158 ÷ 12 = 13 R 2 → <b>13</b> full boxes and 2 pencils left.</p>
        <p><b>Think about the remainder:</b> If 158 students go by buses of 12 seats, we need <b>14</b> buses (we round up so nobody stays behind).</p>`
      }
    ],
    terms: [
      { t: "divisible", d: "can be divided with remainder 0." },
      { t: "dividend", d: "the number being divided." },
      { t: "divisor", d: "the number we divide by." },
      { t: "quotient", d: "the result of division." },
      { t: "remainder", d: "what is left over; smaller than the divisor." },
      { t: "even / odd", d: "even: 0, 2, 4…; odd: 1, 3, 5…" }
    ],
    levels: [
      { name: "Concepts", questions: [
        { q: "A number is divisible by another if the remainder is…", o: ["0", "1", "the divisor", "the quotient"], e: "Definition." },
        { q: "In 45 ÷ 5 = 9, the dividend is…", o: ["45", "5", "9", "0"], e: "Parts." },
        { q: "In 45 ÷ 5 = 9, the divisor is…", o: ["5", "45", "9", "0"], e: "Parts." },
        { q: "In 45 ÷ 5 = 9, the quotient is…", o: ["9", "45", "5", "0"], e: "Parts." },
        { q: "dividend = …", o: ["divisor × quotient + remainder", "divisor + quotient", "quotient − remainder", "divisor ÷ quotient"], e: "Rule." },
        { q: "The remainder must be … the divisor.", o: ["smaller than", "bigger than", "equal to", "double"], e: "Rule." },
        { q: "The even numbers are…", o: ["0, 2, 4, 6, 8, …", "1, 3, 5, 7, …", "5, 10, 15", "3, 6, 9"], e: "Remember." },
        { q: "The odd numbers are…", o: ["1, 3, 5, 7, …", "0, 2, 4, 6, …", "10, 20, 30", "4, 8, 12"], e: "Remember." },
        { q: "25 ÷ 4 = 6 R 1, so 25 is not divisible by 4.", t: true, e: "Remainder ≠ 0." },
        { q: "If the remainder is 0, the number is not divisible.", t: false, e: "It is divisible." }
      ]},
      { name: "Quotients", questions: [div(60, 7), div(35, 4), div(120, 4), div(29, 5), div(18, 6), div(158, 12), div(245, 7), div(500, 8), div(96, 6), div(1000, 9)] },
      { name: "Remainders", questions: [rem(60, 7), rem(35, 4), rem(29, 5), rem(158, 12), rem(100, 9), rem(77, 6), rem(250, 11), rem(83, 10), rem(64, 5), rem(301, 4)] },
      { name: "Rules", questions: [
        { q: "A number is divisible by 2 if its ones digit is…", o: ["even", "odd", "5", "9"], e: "Rule." },
        { q: "A number is divisible by 3 if…", o: ["the sum of its digits is divisible by 3", "it ends in 3", "it is odd", "it ends in 0"], e: "Rule." },
        { q: "A number is divisible by 5 if its ones digit is…", o: ["0 or 5", "only 5", "even", "3"], e: "Rule." },
        { q: "A number is divisible by 10 if its ones digit is…", o: ["0", "5", "1", "even"], e: "Rule." },
        { q: "A number is divisible by 6 if it is divisible by…", o: ["2 and 3", "2 and 5", "3 and 9", "6 only"], e: "Rule." },
        { q: "A number is divisible by 9 if…", o: ["the sum of its digits is divisible by 9", "it ends in 9", "it is odd", "it ends in 0"], e: "Rule." },
        { q: "A number is divisible by 4 if…", o: ["the number formed by its last two digits is divisible by 4", "it ends in 4", "it is even", "its digits sum to 4"], e: "Rule." },
        { q: "Every number divisible by 9 is also divisible by…", o: ["3", "6", "2", "5"], e: "9 = 3 × 3." },
        { q: "Every number divisible by 10 is also divisible by 2 and 5.", t: true, e: "10 = 2 × 5." },
        { q: "Every even number is divisible by 4.", t: false, e: "e.g. 6, 10." }
      ]},
      { name: "Yes or no?", questions: [isDiv(346, 2), isDiv(471, 3), isDiv(1316, 4), isDiv(235, 5), isDiv(114, 6), isDiv(729, 9), isDiv(480, 10), isDiv(415, 3), isDiv(222, 4), isDiv(125, 10)] },
      { name: "Choose the number", questions: [
        { q: "Which number is divisible by 3?", o: ["123", "124", "125", "127"], e: "1+2+3 = 6." },
        { q: "Which number is divisible by 9?", o: ["531", "532", "533", "534"], e: "5+3+1 = 9." },
        { q: "Which number is divisible by 4?", o: ["732", "734", "738", "742"], e: "32 ÷ 4 = 8." },
        { q: "Which number is divisible by 6?", o: ["216", "214", "215", "217"], e: "Even and 2+1+6 = 9." },
        { q: "Which number is divisible by 5 but not by 10?", o: ["85", "80", "90", "100"], e: "Ends in 5." },
        { q: "Which number is divisible by both 2 and 5?", o: ["70", "75", "72", "65"], e: "Ends in 0." },
        { q: "Which number is NOT divisible by 3?", o: ["101", "102", "111", "123"], e: "1+0+1 = 2." },
        { q: "The smallest 3-digit number divisible by 9…", o: ["108", "100", "99", "117"], e: "1+0+8 = 9." },
        { q: "The greatest 2-digit number divisible by 4…", o: ["96", "98", "99", "92"], e: "96 ÷ 4 = 24." },
        { q: "Missing digit: 4□2 is divisible by 9. □ = ?", o: ["3", "2", "4", "5"], e: "4+3+2 = 9." }
      ]},
      { name: "Missing digits", questions: [
        M("Smallest digit □ so that 5□ is divisible by 3:", 1, [0, 2], "5+1 = 6."),
        M("Smallest digit □ so that 7□ is divisible by 4:", 2, [0, 4], "72 ÷ 4 = 18."),
        M("Digit □ so that 23□ is divisible by 10:", 0, [5, 1], "Ends in 0."),
        M("Smallest digit □ so that 2□4 is divisible by 9:", 3, [0, 6], "2+3+4 = 9."),
        M("Smallest digit □ so that 1□5 is divisible by 3:", 0, [3, 1], "1+0+5 = 6."),
        M("Greatest digit □ so that 6□ is divisible by 5:", 5, [0, 9], "65."),
        M("Smallest digit □ so that 4□0 is divisible by 6:", 2, [0, 1], "420: even and 6 divisible by 3."),
        M("Greatest digit □ so that 3□6 is divisible by 9:", 9, [0, 3], "3+9+6 = 18."),
        M("How many digits □ make 8□ divisible by 2?", 5, [4, 10], "0, 2, 4, 6, 8."),
        M("How many of the numbers 1–9 divide 60 exactly?", 6, [7, 5], "1, 2, 3, 4, 5, 6 (not 7, 8, 9).")
      ]},
      { name: "Real world", questions: [
        M("158 pencils are packed in boxes of 12. How many full boxes?", 13, [14, 12], "158 = 12 × 13 + 2."),
        M("158 students go by buses of 12 seats. How many buses are needed?", 14, [13, 12], "Round up: 13 R 2 → 14."),
        M("A farmer has 245 eggs in trays of 30. How many full trays?", 8, [9, 7], "245 = 30 × 8 + 5."),
        M("How many eggs are left over (245 eggs, trays of 30)?", 5, [15, 8], "245 − 240."),
        M("96 chocolates are shared equally among 8 children. Each gets…", 12, [11, 13], "96 ÷ 8."),
        M("A rope of 100 m is cut into pieces of 7 m. How many full pieces?", 14, [15, 13], "100 = 7 × 14 + 2."),
        M("Ali reads 15 pages a day. A 210-page book takes … days.", 14, [15, 12], "210 ÷ 15."),
        M("A school trip costs 1,200 pounds for 40 students. Each pays…", 30, [40, 35], "1,200 ÷ 40."),
        M("365 days = how many full weeks?", 52, [53, 51], "365 = 7 × 52 + 1."),
        { q: "Can 24 students be divided into equal teams of 5?", t: false, e: "24 ÷ 5 = 4 R 4." }
      ]},
      { name: "True or false", questions: [
        { q: "0 is an even number.", t: true, e: "Ends in 0." },
        { q: "A number ending in 5 is always odd.", t: true, e: "5 is odd." },
        { q: "Every number divisible by 6 is divisible by 3.", t: true, e: "6 = 2 × 3." },
        { q: "Every number divisible by 3 is divisible by 6.", t: false, e: "e.g. 9." },
        { q: "2,000 is divisible by 4.", t: true, e: "00 ÷ 4 = 0." },
        { q: "111 is divisible by 3.", t: true, e: "1+1+1 = 3." },
        { q: "3,333 is divisible by 9.", t: false, e: "Sum = 12." },
        { q: "The remainder can be bigger than the divisor.", t: false, e: "Always smaller." },
        { q: "If a number is divisible by 2 and 5, it is divisible by 10.", t: true, e: "10 = 2 × 5." },
        { q: "Every whole number is divisible by 1.", t: true, e: "n ÷ 1 = n, remainder 0." }
      ]},
      { name: "Challenge", questions: [
        M("Find the dividend: divisor 7, quotient 12, remainder 3.", 87, [84, 90], "7 × 12 + 3."),
        M("Find the dividend: divisor 9, quotient 15, remainder 4.", 139, [135, 144], "9 × 15 + 4."),
        M("The largest possible remainder when dividing by 8…", 7, [8, 1], "Remainder < divisor."),
        M("How many numbers from 1 to 50 are divisible by 5?", 10, [9, 11], "5, 10, …, 50."),
        M("How many numbers from 1 to 30 are divisible by 3?", 10, [9, 11], "3, 6, …, 30."),
        M("Smallest number divisible by 2, 3 and 5…", 30, [10, 15], "2 × 3 × 5."),
        M("Smallest 4-digit number divisible by 10…", 1000, [1010, 1001], "Ends in 0."),
        { q: "Which number is divisible by 2, 3, 4, 5 and 6?", o: ["60", "30", "40", "90"], e: "60." },
        { q: "A number is divisible by 9 and by 2. It must be divisible by…", o: ["18", "11", "7", "4"], e: "9 × 2." },
        { q: "Best summary of the lesson…", o: ["A number is divisible when the remainder is 0; we use rules for 2, 3, 4, 5, 6, 9 and 10", "Remainders are bigger than divisors", "Odd numbers are divisible by 2", "Every number is divisible by 4"], e: "Summary." }
      ]}
    ]
  });
})();
