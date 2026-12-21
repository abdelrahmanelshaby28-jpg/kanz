(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const sym = (x, y) => (x > y ? ">" : x < y ? "<" : "=");
  const CMP = (l, lv, r, rv) => { const s = sym(lv, rv); return C(`Compare: ${l} ☐ ${r}`, [s].concat([">", "<", "="].filter(z => z !== s)).concat(["can't tell"]), `${lv} ${s} ${rv}`); };
  const PR = (a, b) => M(`${a} × ${b} = ?`, a * b, [a * b + a, a * b - b, a + b]);
  const L = (a, b) => M(`${a} × ? = ${a * b}`, b, [b + 1, b - 1 > 0 ? b - 1 : b + 2], `${a} × ${b} = ${a * b}`);
  const R = (a, b) => M(`? × ${b} = ${a * b}`, a, [a + 1, a - 1 > 0 ? a - 1 : a + 2], `${a} × ${b} = ${a * b}`);
  const SP = (a, b, p) => M(`${a} × ${b} = (${a} × ${p}) + (${a} × ?)`, b - p, [p, b], `${b} = ${p} + ${b - p}`);
  const SUM = (a, p, q) => M(`(${a} × ${p}) + (${a} × ${q}) = ?`, a * (p + q), [a * p, a * q], `${a * p} + ${a * q}`);

  registerLesson({ id: "p3-me-1-1", lang: "en", title: "Properties of Multiplication (Part 1)",
    intro: "Multiplication is repeated addition of equal groups! In this lesson we review what multiplication means, learn the commutative property, and see how a product changes when one factor grows by 1. ✖️",
    sections: [
      { icon: "🍎", h: "What is multiplication?", html: `<p>Multiplication is <b>repeated addition</b> of equal groups. 4 plates with 3 apples each: 3 + 3 + 3 + 3 = 4 × 3 = 12.</p><p>In 4 × 3 = 12, the numbers 4 and 3 are <b>factors</b> and 12 is the <b>product</b>.</p>` },
      { icon: "🔄", h: "Commutative property", html: `<p>Changing the order of the factors does <b>not</b> change the product: 3 × 5 = 5 × 3 = 15.</p>` },
      { icon: "➕", h: "One more group", html: `<p>If one factor increases by 1, the product increases by the other factor: 6 × 4 = 6 × 3 + 6.</p>` }
    ],
    terms: [{ t: "factor", d: "a number being multiplied." }, { t: "product", d: "the answer of multiplication." }, { t: "commutative property", d: "a × b = b × a." }, { t: "equal groups", d: "groups with the same number of items." }],
    levels: [
      { name: "Concepts", questions: [
        C("Multiplication is:", ["repeated addition of equal groups", "repeated subtraction", "sharing", "comparing"]),
        C("In 4 × 3 = 12, the number 12 is the:", ["product", "factor", "sum", "difference"]),
        C("The commutative property means:", ["changing the order doesn't change the product", "the product doubles", "the product is zero", "we subtract"]),
        C("Which shows the commutative property?", ["6 × 4 = 4 × 6", "6 × 4 = 24", "6 + 4 = 10", "6 − 4 = 2"]),
        T("3 × 5 = 5 × 3", true), T("6 × 4 = 6 + 4", false), T("5 + 5 + 5 = 3 × 5", true),
        T("If a factor increases by 1, the product stays the same.", false), C("The symbol for multiplication is:", ["×", "+", "−", "÷"]), T("Factors are the numbers we multiply.", true)
      ]},
      { name: "Repeated addition", questions: [
        M("3 + 3 + 3 + 3 = ? × 3", 4, [3, 12]), M("5 + 5 + 5 = 3 × ?", 5, [3, 15]), M("7 + 7 = ? × 7", 2, [7, 14]), M("6 + 6 + 6 = ?", 18, [12, 24]),
        M("4 + 4 + 4 + 4 + 4 = ?", 20, [16, 24]), M("9 + 9 + 9 = ? × 9", 3, [9, 27]), M("2 + 2 + 2 + 2 + 2 = 5 × ?", 2, [5, 10]),
        M("4 plates with 3 apples each. How many apples?", 12, [7, 15]), M("3 rows with 5 cups each. How many cups?", 15, [8, 18]), M("8 + 8 + 8 + 8 = ?", 32, [24, 40])
      ]},
      { name: "Commutative property", questions: [
        M("3 × 8 = 8 × ?", 3, [8, 24]), M("5 × 9 = ? × 5", 9, [5, 45]), M("7 × 4 = 4 × ?", 7, [4, 28]), M("If 9 × 5 = 45, then 5 × 9 = ?", 45, [14, 54]),
        M("If 8 × 7 = 56, then 7 × 8 = ?", 56, [15, 63]), M("4 × 9 = 9 × ?", 4, [9, 36]), M("10 × 8 = 8 × ?", 10, [8, 80]), M("? × 7 = 7 × 6", 6, [7, 42]),
        M("6 × 2 = ? × 6", 2, [6, 12]), M("If 6 × 4 = 24, then 4 × 6 = ?", 24, [10, 20])
      ]},
      { name: "Products", questions: [PR(3, 5), PR(6, 4), PR(7, 3), PR(8, 2), PR(9, 4), PR(5, 7), PR(6, 6), PR(8, 5), PR(7, 7), PR(9, 3)] },
      { name: "More / less by", questions: [
        M("8 × 3 is more than 7 × 3 by:", 3, [1, 8]), M("9 × 2 is more than 8 × 2 by:", 2, [1, 9]), M("3 × 8 is more than 3 × 7 by:", 3, [1, 8]),
        M("6 × 7 is less than 6 × 8 by:", 6, [1, 7]), M("5 × 4 is less than 5 × 5 by:", 5, [1, 4]), M("2 × 6 is more than 2 × 5 by:", 2, [1, 6]),
        M("7 × 4 is less than 8 × 4 by:", 4, [1, 7]), M("9 × 7 is less than 9 × 8 by:", 9, [1, 7]), M("8 × 8 is more than 8 × 7 by:", 8, [1, 7]), M("4 × 3 is more than 3 × 3 by:", 3, [1, 4])
      ]},
      { name: "Complete", questions: [
        M("6 × 4 = 6 × 3 + ?", 6, [3, 4]), M("7 × 5 = 7 × 4 + ?", 7, [4, 5]), M("5 × 3 = 5 × 2 + ?", 5, [2, 3]), M("8 × 6 = 8 × 5 + ?", 8, [5, 6]),
        M("6 × 3 = 6 × 4 − ?", 6, [3, 4]), M("9 × 2 = 9 × 3 − ?", 9, [2, 3]), M("4 × 8 = 4 × 7 + ?", 4, [7, 8]), M("3 × 9 = 3 × 8 + ?", 3, [8, 9]),
        M("7 × 7 = 7 × 8 − ?", 7, [8, 1]), M("5 × 6 = 5 × 5 + ?", 5, [6, 1])
      ]},
      { name: "Compare", questions: [CMP("8 × 6", 48, "8 × 5", 40), CMP("3 × 7", 21, "7 × 3", 21), CMP("4 × 5", 20, "4 × 6", 24), CMP("9 × 2", 18, "2 × 9", 18), CMP("6 × 6", 36, "5 × 7", 35), CMP("7 × 3", 21, "6 × 3", 18), CMP("5 × 8", 40, "8 × 4", 32), CMP("2 × 9", 18, "3 × 6", 18), CMP("9 × 4", 36, "6 × 6", 36), CMP("8 × 3", 24, "4 × 7", 28)] },
      { name: "Word problems", questions: [
        M("There are 5 groups of 6 students. How many students?", 30, [11, 35]), M("…One more group of 6 joins. How many now?", 36, [31, 42]),
        M("A garden has 9 beds with 3 roses each. How many roses?", 27, [12, 24]), M("…The gardener adds one more bed of 3. How many roses now?", 30, [28, 33]),
        M("Eman reads 8 pages a day for 6 days. How many pages?", 48, [56, 40]), M("Mahmoud trains 2 hours a day for 3 days. How many hours?", 6, [5, 8]),
        M("Mohamed buys 4 bags with 5 biscuits each. How many biscuits?", 20, [9, 25]), M("…He eats one whole bag. How many are left?", 15, [20, 16]),
        M("4 boxes with 7 pens each. How many pens?", 28, [11, 24]), M("A spider has 8 legs. How many legs do 3 spiders have?", 24, [11, 32])
      ]},
      { name: "True or false", questions: [
        T("8 × 3 = 3 × 8", true), T("5 × 6 = 30", true), T("7 × 4 = 24", false), T("9 × 2 is more than 8 × 2 by 2.", true), T("6 × 5 > 6 × 6", false),
        T("4 × 4 + 4 = 4 × 5", true), T("3 × 9 = 9 + 3", false), T("2 × 7 = 7 + 7", true), T("10 × 3 = 3 × 10", true), T("8 × 7 = 54", false)
      ]},
      { name: "Challenge", questions: [
        M("If 6 × 8 = 48, then 6 × 9 = ?", 54, [49, 56]), M("If 9 × 5 = 45, then 9 × 6 = ?", 54, [50, 46]), M("If 7 × 8 = 56, then 7 × 9 = ?", 63, [57, 64]),
        M("Two numbers have a product of 40. One is 5. The other is:", 8, [35, 45]),
        C("Sherine said: if 6 × 8 = 48, then 6 × 9 = 49. The mistake:", ["It should be 54; we add 6", "It should be 56", "It should be 47", "No mistake"]),
        M("3 × 7 = 3 × 6 + ?", 3, [6, 7]), M("? × 9 = 9 × 4", 4, [9, 36]), M("5 + 5 + 5 + 5 + 5 + 5 = ? × 5", 6, [5, 30]), M("10 × 10 = ?", 100, [20, 1000]),
        T("If a factor increases by 1, the product increases by the other factor.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-1-2", lang: "en", title: "Properties of Multiplication (Part 2)",
    intro: "Want to find 8 × 7 easily? Break one factor into two smaller numbers you know, multiply each part, then add! This is the distributive property. 🧩",
    sections: [
      { icon: "🧩", h: "Break apart (distribute)", html: `<p>8 × 4 = (5 × 4) + (3 × 4) = 20 + 12 = 32.</p><p>Or break 4 into 3 + 1: (8 × 3) + (8 × 1) = 24 + 8 = 32. Same product!</p>` },
      { icon: "✏️", h: "Examples", html: `<p>9 × 5 = (9 × 4) + (9 × 1) = 36 + 9 = 45 • 7 × 8 = (7 × 5) + (7 × 3) = 35 + 21 = 56</p><div class="tip">💡 Choose easy parts like 5, 2, 1 or 10.</div>` }
    ],
    terms: [{ t: "distributive property", d: "a × (b + c) = a × b + a × c." }, { t: "break apart", d: "split a number into two parts." }, { t: "partial products", d: "the products of each part." }],
    levels: [
      { name: "Concepts", questions: [
        C("We can find a product by:", ["breaking apart a factor", "subtracting the factors", "dividing the factors", "changing the answer"]),
        T("Breaking apart gives the same product every time.", true), C("7 can be broken into:", ["5 + 2", "5 + 3", "4 + 4", "6 + 2"]), C("9 can be broken into:", ["5 + 4", "5 + 5", "6 + 4", "7 + 3"]),
        T("6 × 7 = (6 × 5) + (6 × 2)", true), T("8 × 3 = (5 × 3) + (2 × 3)", false), T("(4 × 2) + (4 × 3) = 4 × 5", true), T("9 × 4 = (9 × 2) + (9 × 3)", false),
        C("The best way to break 6:", ["5 + 1", "6 + 0", "4 + 3", "7 − 1"]), C("8 × 4 = (5 × 4) + (? × 4)", ["3", "4", "5", "8"])
      ]},
      { name: "Break apart 1", questions: [SP(8, 4, 3), SP(6, 7, 5), SP(9, 5, 4), SP(4, 8, 5), SP(7, 6, 5), SP(5, 9, 5), SP(3, 7, 5), SP(6, 8, 4), SP(8, 7, 5), SP(9, 6, 3)] },
      { name: "Find the product", questions: [SUM(4, 2, 5), SUM(7, 3, 4), SUM(6, 5, 3), SUM(9, 1, 6), SUM(8, 2, 3), SUM(5, 4, 3), SUM(3, 5, 4), SUM(7, 1, 5), SUM(4, 5, 4), SUM(9, 2, 5)] },
      { name: "Break the first factor", questions: [
        M("(5 × 7) + (2 × 7) = ? × 7", 7, [10, 3]), M("(3 × 4) + (5 × 4) = ? × 4", 8, [15, 2]), M("(1 × 9) + (4 × 9) = ? × 9", 5, [4, 3]),
        M("(6 × 3) + (2 × 3) = ? × 3", 8, [12, 4]), M("(5 × 6) + (4 × 6) = ? × 6", 9, [20, 1]), M("9 × 5 = (? × 5) + (4 × 5)", 5, [4, 9]),
        M("7 × 4 = (5 × 4) + (? × 4)", 2, [3, 7]), M("6 × 9 = (? × 9) + (1 × 9)", 5, [6, 9]), M("8 × 6 = (4 × 6) + (? × 6)", 4, [2, 8]), M("9 × 3 = (5 × 3) + (? × 3)", 4, [5, 3])
      ]},
      { name: "Two ways", questions: [
        M("9 × 5 = 36 + ? (9 × 4 + 9 × 1)", 9, [5, 4]), M("9 × 5 = 25 + ? (5 × 5 + 4 × 5)", 20, [5, 45]), M("6 × 4 = 12 + ? (6 × 2 + 6 × 2)", 12, [6, 24]),
        M("7 × 7 = ? + 14 (7 × 5 + 7 × 2)", 35, [49, 21]), M("7 × 7 = ?", 49, [42, 56]), M("8 × 8 = 40 + ? (8 × 5 + 8 × 3)", 24, [16, 32]),
        M("8 × 8 = ?", 64, [56, 72]), M("6 × 9 = 30 + ? (6 × 5 + 6 × 4)", 24, [20, 54]), M("6 × 9 = ?", 54, [45, 63]), M("7 × 12 = 70 + ? (7 × 10 + 7 × 2)", 14, [12, 2])
      ]},
      { name: "Find the mistake", questions: [
        C("Zeina wrote 8 × 7 = (5 × 7) + (4 × 7) = 63. The mistake:", ["8 = 5 + 3, not 5 + 4; the product is 56", "No mistake", "It is 64", "We should subtract"]),
        C("Omar wrote 6 × 8 = (6 × 4) + (6 × 3). Correct:", ["(6 × 4) + (6 × 4)", "(6 × 5) + (6 × 4)", "(6 × 4) − (6 × 4)", "(6 × 8) + (6 × 1)"]),
        C("Ahmed wrote 7 × 6 = (7 × 5) + (7 × 1) = 41. The mistake:", ["35 + 7 = 42, not 41", "Wrong parts", "No mistake", "It is 48"]),
        T("8 × 9 = (8 × 5) + (8 × 4) = 72", true), T("4 × 7 = (4 × 5) + (4 × 3) = 32", false), T("5 × 8 = (5 × 4) + (5 × 4) = 40", true),
        T("3 × 9 = (3 × 5) + (3 × 4) = 27", true), T("6 × 6 = (6 × 3) + (6 × 2) = 36", false), T("9 × 9 = (9 × 5) + (9 × 4) = 81", true),
        C("Mariam wrote 9 × 4 = (5 × 4) + (4 × 4) = 36. Her answer is:", ["correct", "wrong, 32", "wrong, 40", "wrong, subtract"])
      ]},
      { name: "Word problems", questions: [
        M("7 rows of 6 students. How many students?", 42, [13, 48]), M("8 boxes with 9 oranges each. How many oranges?", 72, [17, 81]),
        M("6 cartons with 8 eggs each. How many eggs?", 48, [14, 54]), M("9 shelves with 7 books each. How many books?", 63, [16, 56]),
        M("4 boxes with 9 crayons each. How many crayons?", 36, [13, 45]), M("5 rows of 8 trees. How many trees?", 40, [13, 45]),
        M("A pen costs LE 7. How much do 8 pens cost?", 56, [15, 49]), M("A week has 7 days. How many days in 6 weeks?", 42, [13, 49]),
        M("A car has 4 wheels. How many wheels do 9 cars have?", 36, [13, 32]), M("A chicken has 2 legs. How many legs do 8 chickens have?", 16, [10, 18])
      ]},
      { name: "True or false", questions: [
        T("(2 × 6) + (3 × 6) = 5 × 6", true), T("(4 × 3) + (4 × 3) = 4 × 6", true), T("(7 × 2) + (7 × 2) = 7 × 2", false), T("(5 × 9) + (1 × 9) = 54", true),
        T("(9 × 1) + (9 × 6) = 9 × 7", true), T("(3 × 5) + (3 × 4) = 3 × 20", false), T("(6 × 5) + (6 × 3) = 48", true), T("(8 × 1) + (8 × 2) = 8 × 2", false),
        T("(4 × 5) + (4 × 2) = 28", true), T("(9 × 5) + (9 × 5) = 90", true)
      ]},
      { name: "Missing parts", questions: [
        M("6 × 7 = (6 × ?) + (6 × 2)", 5, [7, 2]), M("8 × 9 = (8 × 5) + (8 × ?)", 4, [5, 9]), M("4 × 6 = (4 × 3) + (4 × ?)", 3, [6, 4]),
        M("7 × 9 = (7 × 4) + (7 × ?)", 5, [4, 9]), M("5 × 7 = (5 × 5) + (5 × ?)", 2, [5, 7]), M("3 × 8 = (3 × 4) + (3 × ?)", 4, [8, 3]),
        M("9 × 8 = (9 × ?) + (9 × 3)", 5, [8, 3]), M("2 × 9 = (2 × 5) + (2 × ?)", 4, [5, 9]), M("6 × 6 = (6 × 4) + (6 × ?)", 2, [4, 6]), M("8 × 5 = (8 × 2) + (8 × ?)", 3, [5, 2])
      ]},
      { name: "Challenge", questions: [
        M("A number is split into 5 and another number. Each part is multiplied by 4, and the sum is 32. What is the number?", 8, [3, 5]),
        M("(10 × 7) − (1 × 7) = ? × 7", 9, [11, 10]), M("(10 × 6) − (1 × 6) = ?", 54, [60, 66]), M("(5 × 8) + (5 × 8) = 10 × ?", 8, [5, 16]),
        M("7 × 12 = ?", 84, [72, 70]), M("6 × 13 = (6 × 10) + (6 × 3) = ?", 78, [63, 69]),
        C("Which is a correct way to find 6 × 7?", ["(6 × 5) + (6 × 2)", "(6 × 4) + (6 × 4)", "(6 × 3) + (6 × 3)", "(6 × 7) + (6 × 1)"]),
        M("9 × 11 = (9 × 10) + (9 × 1) = ?", 99, [90, 91]), M("4 × 15 = (4 × 10) + (4 × 5) = ?", 60, [40, 45]), T("We can break apart either factor and get the same product.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-1-3", lang: "en", title: "Multiplying by 10 and 0",
    intro: "Multiplying by 10 is easy: just put a zero at the end! Multiplying by 0 is even easier: the answer is always zero. 🔟0️⃣",
    sections: [
      { icon: "🔟", h: "Multiplying by 10", html: `<p>To multiply a number by 10, write a <b>zero</b> at the right: 3 × 10 = 30 • 7 × 10 = 70 • 10 × 10 = 100.</p>` },
      { icon: "0️⃣", h: "Multiplying by 0 and 1", html: `<ul><li>Any number × 0 = 0: 6 × 0 = 0.</li><li>Any number × 1 = the same number: 8 × 1 = 8.</li></ul><div class="tip">💡 5 groups of 0 apples = no apples! So 5 × 0 = 0.</div>` }
    ],
    terms: [{ t: "× 10", d: "write a zero at the right." }, { t: "× 0", d: "the product is always 0." }, { t: "× 1", d: "the product is the same number." }],
    levels: [
      { name: "Concepts", questions: [
        C("When we multiply a number by 10:", ["we write a zero at the right", "we remove a digit", "the answer is 0", "the answer is the same"]),
        C("Any number × 0 =", ["0", "the same number", "10", "1"]), C("Any number × 1 =", ["the same number", "0", "1", "10"]),
        T("8 × 0 = 8", false), T("1 × 9 = 9", true), T("10 × 4 = 40", true), T("0 × 15 = 15", false), T("6 × 10 = 60", true), T("10 × 10 = 100", true),
        C("5 groups with 0 apples each:", ["0", "5", "50", "1"])
      ]},
      { name: "× 10", questions: [3, 7, 8, 5, 9, 2, 4, 6, 1, 10].map(n => M(`${n} × 10 = ?`, n * 10, [n, n + 10])) },
      { name: "× 0 and × 1", questions: [M("6 × 0 = ?", 0, [6, 60]), M("0 × 9 = ?", 0, [9, 90]), M("13 × 0 = ?", 0, [13, 1]), M("0 × 15 = ?", 0, [15, 150]), M("0 × 17 = ?", 0, [17, 1]), M("7 × 1 = ?", 7, [0, 8]), M("1 × 8 = ?", 8, [0, 9]), M("12 × 1 = ?", 12, [0, 13]), M("1 × 1 = ?", 1, [0, 2]), M("0 × 1 = ?", 0, [1, 10])] },
      { name: "Missing number", questions: [M("6 × ? = 60", 10, [6, 0]), M("? × 10 = 90", 9, [10, 900]), M("8 × ? = 0", 0, [8, 1]), M("? × 10 = 50", 5, [10, 500]), M("7 × ? = 70", 10, [7, 0]), M("? × 9 = 0", 0, [9, 1]), M("4 × ? = 40", 10, [4, 0]), M("10 × ? = 30", 3, [10, 300]), M("? × 1 = 6", 6, [1, 0]), M("10 × ? = 100", 10, [1, 0])] },
      { name: "Compare", questions: [CMP("3 × 10", 30, "2 × 10", 20), CMP("12 × 0", 0, "10 × 0", 0), CMP("4 × 10", 40, "14 × 0", 0), CMP("9 × 10", 90, "10 × 9", 90), CMP("5 × 0", 0, "5 × 1", 5), CMP("10 × 5", 50, "10 × 6", 60), CMP("18 − 18", 0, "0 × 10", 0), CMP("9 × 0", 0, "0 + 9", 9), CMP("1 × 10", 10, "10 × 0", 0), CMP("7 × 10", 70, "8 × 10", 80)] },
      { name: "Score tables", questions: [
        M("2 throws hit the 10-point zone. Points:", 20, [12, 2]), M("7 throws hit the 5-point zone. Points:", 35, [12, 30]), M("1 throw hit the 3-point zone. Points:", 3, [1, 4]),
        M("4 throws hit the 0-point zone. Points:", 0, [4, 40]), M("Total: 20 + 35 + 3 + 0 = ?", 58, [55, 48]), M("4 boxes with 10 pens each:", 40, [14, 44]),
        M("3 boxes with 0 pens each:", 0, [3, 30]), M("2 boxes with 4 pens each:", 8, [6, 10]), M("1 box with 2 pens:", 2, [1, 3]), M("Total pens: 40 + 0 + 8 + 2 = ?", 50, [48, 40])
      ]},
      { name: "Word problems", questions: [
        M("Each row has 10 flowers. There are 5 rows. How many flowers?", 50, [15, 55]), M("A bus holds 10 people. How many in 3 buses?", 30, [13, 33]),
        M("10 tables with 6 books each. How many books?", 60, [16, 66]), M("10 children each get 8 apples. How many apples?", 80, [18, 88]),
        M("A student gets 10 points for each right answer. Mazen got 7 right. Points:", 70, [17, 77]), M("…and 0 points for each of 3 wrong answers. Points for wrong answers:", 0, [3, 30]),
        M("A toy box holds 10 balls. How many balls in 4 boxes?", 40, [14, 44]), M("Each bag has 10 sweets. How many in 9 bags?", 90, [19, 99]),
        M("A notebook costs LE 10. How much for 6 notebooks?", 60, [16, 66]), M("I am a number. Multiply me by 10 and add 10 to get 80. Who am I?", 7, [8, 70])
      ]},
      { name: "True or false", questions: [T("10 × 7 = 7 × 10", true), T("9 × 0 = 0 × 9", true), T("5 × 10 = 15", false), T("0 × 0 = 0", true), T("1 × 0 = 1", false), T("8 × 10 = 80", true), T("3 × 10 > 2 × 10", true), T("4 × 0 > 1 × 0", false), T("10 × 1 = 10", true), T("6 × 10 = 600", false)] },
      { name: "Find the mistake", questions: [
        C("Ahmed said 12 × 10 = 12. Correct:", ["120", "0", "22", "12"]), C("Mona said 7 × 0 = 7. Correct:", ["0", "70", "1", "7"]), C("Ali said 1 × 9 = 1. Correct:", ["9", "0", "10", "1"]),
        C("Karim said 10 × 0 = 10. Correct:", ["0", "100", "1", "10"]), M("10 × 2 + 10 × 3 = ?", 50, [20, 30]), M("(5 × 10) − (5 × 0) = ?", 50, [0, 45]),
        M("0 × 10 + 1 × 10 = ?", 10, [0, 20]), M("(9 × 1) + (9 × 0) = ?", 9, [0, 18]), M("(10 × 4) + (1 × 4) = ? × 4", 11, [10, 14]), M("(10 × 4) + (1 × 4) = ?", 44, [40, 14])
      ]},
      { name: "Challenge", questions: [
        M("? × 10 = 10 × 6", 6, [10, 60]), M("(10 × 3) + (10 × 4) = 10 × ?", 7, [12, 34]), M("(10 × 3) + (10 × 4) = ?", 70, [12, 34]), M("10 × 10 − 10 = ?", 90, [100, 0]),
        M("I am a number. Any number times me is 0. Who am I?", 0, [1, 10]), M("I am a number. Any number times me is itself. Who am I?", 1, [0, 10]),
        M("3 right answers × 10 + 2 wrong answers × 0 = ?", 30, [32, 20]), M("15 × 10 = ?", 150, [25, 105]), M("10 × 20 = ?", 200, [30, 120]), T("Multiplying by 10 adds a zero at the right of any whole number.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-1-4", lang: "en", title: "Finding the Missing Numbers",
    intro: "4 × ? = 12. What is the missing number? Count in the multiplication table of 4 until you reach 12! 🔎",
    sections: [
      { icon: "🔎", h: "How to find it", html: `<p>Think of the <b>multiplication table</b> of the known number until you reach the product.</p><p>7 × ? = 28: 7, 14, 21, <b>28</b> → 7 × 4 = 28, so the missing number is <b>4</b>.</p>` },
      { icon: "🔄", h: "Use the commutative property", html: `<p>? × 4 = 12 is the same as 4 × ? = 12, so the missing number is 3.</p><div class="tip">💡 Always check by multiplying.</div>` }
    ],
    terms: [{ t: "missing number", d: "the unknown number we look for." }, { t: "multiplication table", d: "lists the products of a number." }, { t: "check", d: "multiply to make sure your answer is right." }],
    levels: [
      { name: "Concepts", questions: [
        C("To find ? in 7 × ? = 28, use the table of:", ["7", "28", "addition", "subtraction"]), T("In 4 × ? = 12, the missing number is 3.", true), T("In 5 × ? = 25, the missing number is 4.", false),
        C("? × 4 = 12 is the same as:", ["4 × ? = 12", "4 + ? = 12", "12 × ? = 4", "4 − ? = 12"]), T("We check by multiplying the number we found.", true),
        C("6 × ? = 24. The missing number:", ["4", "3", "6", "18"]), T("In 9 × ? = 0, the missing number is 0.", true), T("In 8 × ? = 8, the missing number is 0.", false),
        C("10 × ? = 70. The missing number:", ["7", "10", "60", "0"]), T("In ? × 3 = 15, the missing number is 5.", true)
      ]},
      { name: "Missing 1", questions: [L(4, 6), L(7, 4), L(5, 5), L(3, 8), L(6, 4), L(8, 3), L(9, 2), L(2, 7), L(5, 8), L(4, 9)] },
      { name: "Missing 2", questions: [R(3, 5), R(6, 3), R(7, 2), R(9, 4), R(8, 6), R(4, 7), R(5, 9), R(2, 8), R(6, 6), R(7, 9)] },
      { name: "Missing 3", questions: [L(9, 9), L(8, 7), L(6, 9), L(7, 7), L(3, 9), L(8, 8), L(9, 6), L(4, 4), L(7, 8), L(6, 7)] },
      { name: "Match", questions: [M("? × 5 = 35", 7, [6, 30]), M("? × 9 = 81", 9, [8, 72]), M("8 × ? = 48", 6, [7, 40]), M("? × 3 = 24", 8, [7, 21]), M("? × 2 = 12", 6, [5, 10]), M("? × 9 = 18", 2, [3, 9]), M("7 × ? = 35", 5, [6, 28]), M("3 × ? = 18", 6, [5, 15]), M("? × 6 = 30", 5, [6, 24]), M("? × 8 = 72", 9, [8, 64])] },
      { name: "With 10, 0 and 1", questions: [M("? × 10 = 80", 8, [10, 70]), M("? × 10 = 100", 10, [1, 90]), M("6 × ? = 0", 0, [1, 6]), M("? × 1 = 9", 9, [1, 0]), M("10 × ? = 60", 6, [10, 50]), M("5 × ? = 50", 10, [5, 45]), M("? × 3 = 0", 0, [3, 1]), M("? × 10 = 90", 9, [10, 80]), M("4 × ? = 4", 1, [0, 4]), M("3 × ? = 30", 10, [3, 27])] },
      { name: "Word problems", questions: [
        M("Ahmed has 6 bags and 24 apples in all, shared equally. How many apples in each bag?", 4, [6, 18]), M("40 seats in 8 equal rows. Seats in each row?", 5, [8, 32]),
        M("27 pens in 3 equal boxes. Pens in each box?", 9, [3, 24]), M("42 trees in 7 equal rows. Trees in each row?", 6, [7, 35]),
        M("36 balloons shared by 9 children. Each gets:", 4, [9, 27]), M("5 notebooks cost LE 45. One notebook costs:", 9, [5, 40]),
        M("4 cars have 16 wheels. One car has:", 4, [12, 2]), M("2 weeks have 14 days. One week has:", 7, [12, 2]),
        M("I am a number. Times 8 gives 56. Who am I?", 7, [8, 48]), M("I am a number. Times 7 gives 49. Who am I?", 7, [6, 42])
      ]},
      { name: "True or false", questions: [T("4 × 6 = 24", true), T("7 × 5 = 30", false), T("3 × 9 = 27", true), T("8 × 4 = 36", false), T("6 × 7 = 42", true), T("9 × 8 = 72", true), T("5 × 7 = 40", false), T("2 × 9 = 18", true), T("7 × 8 = 54", false), T("6 × 6 = 36", true)] },
      { name: "Chapter review", questions: [
        M("3 × 7 is more than 3 × 6 by:", 3, [1, 6]), M("8 × 6 = (8 × 5) + (8 × ?)", 1, [5, 6]), M("9 × 10 = ?", 90, [19, 900]), M("0 × 25 = ?", 0, [25, 250]),
        M("7 × ? = 63", 9, [8, 56]), M("5 × 8 = 8 × ?", 5, [8, 40]), M("(6 × 2) + (6 × 3) = 6 × ?", 5, [6, 1]), M("4 × 8 = 4 × 7 + ?", 4, [7, 8]),
        M("? × 6 = 54", 9, [8, 48]), T("8 × 4 is less than 8 × 5 by 8.", true)
      ]},
      { name: "Challenge", questions: [
        M("? × ? = 64 (same number)", 8, [6, 32]), M("? × ? = 81 (same number)", 9, [8, 27]), M("6 × ? = 4 × 6", 4, [6, 24]), M("3 × ? = 6 × 4", 8, [4, 6]),
        M("2 × ? = 9 × 2", 9, [2, 18]), M("5 × ? = 10 × 4", 8, [4, 10]), M("? × 4 = 2 × 10", 5, [4, 20]),
        C("Which has 6 as the missing number?", ["7 × ? = 42", "7 × ? = 49", "7 × ? = 35", "7 × ? = 56"]), M("? × 9 = 72", 8, [9, 63]), T("We can use multiplication facts to find missing numbers.", true)
      ]}
    ]
  });
})();
