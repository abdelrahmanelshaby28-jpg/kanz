(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const D = (a, b) => M(`${a} ÷ ${b} = ?`, a / b, [b, a / b + 1], `${b} × ${a / b} = ${a}`);
  const SH = (n, k, thing, who) => M(`Share ${n} ${thing} equally among ${k} ${who}. Each gets:`, n / k, [k, n - k]);
  const G = (n, k, thing) => M(`${n} ${thing}, ${k} in each group. How many groups?`, n / k, [k, n - k]);
  const S = (n, k, thing) => M(`${n} ${thing} in ${k} equal groups. How many in each group?`, n / k, [k, n - k]);
  const X = (a, b, n1, n2) => M(`${n1} has ${a} pens and ${n2} has ${b}. How many times as many pens does ${n1} have?`, a / b, [a - b, a + b]);
  const TOT = (b, k, n1, n2) => M(`${n2} has ${b} balls. ${n1} has ${k} times as many. How many does ${n1} have?`, b * k, [b + k, b * k + b]);

  registerLesson({ id: "p3-me-3-1", lang: "en", title: "Division, Sharing and Division",
    intro: "You have 12 sweets to share equally among 3 friends. How many does each get? That is division! We learn its meaning, its symbol, and how it relates to multiplication. ➗",
    sections: [
      { icon: "🍬", h: "Meaning of division", html: `<p><b>Division</b> is sharing equally. Symbol: ÷. 12 ÷ 3 = 4.</p><p>In 12 ÷ 3 = 4: 12 is the <b>dividend</b>, 3 the <b>divisor</b> and 4 the <b>quotient</b>.</p>` },
      { icon: "🔗", h: "Division and multiplication", html: `<p>Division is the opposite of multiplication: 3 × 4 = 12, so 12 ÷ 3 = 4 and 12 ÷ 4 = 3.</p><p><b>Fact family:</b> 3 × 4 = 12 • 4 × 3 = 12 • 12 ÷ 3 = 4 • 12 ÷ 4 = 3</p>` },
      { icon: "➖", h: "Repeated subtraction", html: `<p>12 ÷ 4: 12 − 4 − 4 − 4 = 0. We subtracted 3 times, so 12 ÷ 4 = 3.</p>` }
    ],
    terms: [{ t: "division", d: "equal sharing, symbol ÷." }, { t: "dividend", d: "the number being divided." }, { t: "divisor", d: "the number we divide by." }, { t: "quotient", d: "the answer of division." }, { t: "fact family", d: "related × and ÷ facts." }],
    levels: [
      { name: "Concepts", questions: [
        C("Division is:", ["equal sharing", "repeated addition", "multiplying", "comparing"]), C("The symbol for division:", ["÷", "×", "+", "−"]),
        C("In 12 ÷ 3 = 4, 4 is the:", ["quotient", "dividend", "divisor", "product"]), C("In 12 ÷ 3 = 4, 12 is the:", ["dividend", "divisor", "quotient", "remainder"]),
        C("Division is the opposite of:", ["multiplication", "addition", "subtraction", "comparing"]), T("If 3 × 4 = 12, then 12 ÷ 4 = 3.", true), T("Division is repeated subtraction.", true),
        T("12 ÷ 3 = 3 ÷ 12", false), T("Any number ÷ 1 = the same number.", true), T("Any number (not 0) ÷ itself = 1.", true)
      ]},
      { name: "Divide 1", questions: [D(12, 3), D(10, 2), D(15, 5), D(8, 4), D(18, 3), D(20, 4), D(14, 2), D(16, 4), D(21, 3), D(25, 5)] },
      { name: "Divide 2", questions: [D(24, 6), D(28, 7), D(36, 4), D(30, 5), D(42, 6), D(35, 7), D(27, 9), D(32, 8), D(45, 5), D(40, 8)] },
      { name: "Divide 3", questions: [D(48, 6), D(56, 7), D(63, 9), D(54, 6), D(72, 8), D(81, 9), D(49, 7), D(64, 8), D(70, 10), D(90, 10)] },
      { name: "Fact families", questions: [
        M("3 × 4 = 12, so 12 ÷ 4 = ?", 3, [4, 12]), M("5 × 6 = 30, so 30 ÷ 5 = ?", 6, [5, 25]), M("7 × 8 = 56, so 56 ÷ 8 = ?", 7, [8, 48]), M("9 × 4 = 36, so 36 ÷ 9 = ?", 4, [9, 27]),
        M("6 × 7 = 42, so 42 ÷ 6 = ?", 7, [6, 36]), M("To find 24 ÷ 6 think: 6 × ? = 24", 4, [6, 18]), M("To find 45 ÷ 9 think: 9 × ? = 45", 5, [9, 36]),
        C("Which is NOT in the fact family of 3, 5, 15?", ["15 ÷ 15 = 1", "3 × 5 = 15", "15 ÷ 3 = 5", "15 ÷ 5 = 3"]), C("Which IS in the fact family of 4, 7, 28?", ["28 ÷ 4 = 7", "28 + 4 = 32", "7 − 4 = 3", "4 × 4 = 16"]),
        T("8 × 3 = 24 and 24 ÷ 3 = 8 are in the same fact family.", true)
      ]},
      { name: "Sharing", questions: [SH(12, 3, "sweets", "children"), SH(20, 4, "pens", "pupils"), SH(18, 6, "balls", "boxes"), SH(24, 8, "apples", "plates"), SH(30, 5, "notebooks", "pupils"), SH(16, 2, "balloons", "children"), SH(35, 7, "roses", "vases"), SH(40, 10, "pounds", "children"), SH(27, 3, "cakes", "boxes"), SH(42, 7, "cards", "players")] },
      { name: "Repeated subtraction", questions: [
        M("12 − 4 − 4 − 4 = 0, so 12 ÷ 4 = ?", 3, [4, 12]), M("15 − 5 − 5 − 5 = 0, so 15 ÷ 5 = ?", 3, [5, 15]), M("10 − 2 − 2 − 2 − 2 − 2 = 0, so 10 ÷ 2 = ?", 5, [2, 10]),
        M("How many times can you subtract 6 from 18 to reach 0?", 3, [6, 4]), M("How many times can you subtract 7 from 28?", 4, [7, 3]), M("How many times can you subtract 9 from 36?", 4, [9, 5]),
        M("How many times can you subtract 3 from 21?", 7, [3, 6]), M("How many times can you subtract 8 from 40?", 5, [8, 4]), T("20 ÷ 5 = 4 because we subtract 5 four times.", true), T("16 ÷ 4 = 3", false)
      ]},
      { name: "True or false", questions: [T("30 ÷ 6 = 5", true), T("28 ÷ 4 = 6", false), T("9 ÷ 9 = 1", true), T("7 ÷ 1 = 7", true), T("0 ÷ 5 = 0", true), T("50 ÷ 10 = 5", true), T("64 ÷ 8 = 9", false), T("36 ÷ 6 = 6", true), T("48 ÷ 8 = 7", false), T("81 ÷ 9 = 9", true)] },
      { name: "Word problems", questions: [
        M("32 notebooks shared among 8 pupils. Each gets:", 4, [8, 24]), M("45 oranges in 9 equal boxes. In each box:", 5, [9, 36]), M("6 pens cost LE 36. One pen costs:", 6, [30, 42]),
        M("24 biscuits on 4 plates equally. On each plate:", 6, [4, 20]), M("56 trees in 7 equal rows. In each row:", 8, [7, 49]), M("63 pupils in 9 buses equally. In each bus:", 7, [9, 54]),
        M("Sara has LE 20. A pen costs LE 5. How many pens?", 4, [5, 15]), M("72 books on 8 shelves equally. On each shelf:", 9, [8, 64]),
        M("A 30 m rope cut into 3 equal pieces. Each piece:", 10, [3, 27]), M("10 children share LE 100 equally. Each gets:", 10, [100, 90])
      ]},
      { name: "Challenge", questions: [
        M("? ÷ 4 = 6", 24, [10, 2]), M("? ÷ 7 = 5", 35, [12, 2]), M("36 ÷ ? = 9", 4, [9, 27]), M("56 ÷ ? = 8", 7, [8, 48]), M("(20 ÷ 4) + (12 ÷ 3) = ?", 9, [8, 32]),
        M("(18 ÷ 6) × 5 = ?", 15, [3, 30]), C("Which has a quotient of 6?", ["42 ÷ 7", "42 ÷ 6", "36 ÷ 9", "24 ÷ 3"]), C("Which quotient is greatest?", ["40 ÷ 5", "30 ÷ 5", "28 ÷ 7", "36 ÷ 6"]),
        M("I am a number. Divide me by 6 to get 7. Who am I?", 42, [13, 36]), T("We cannot divide by 0.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-3-2", lang: "en", title: "Cases for Division",
    intro: "We use division in two cases: when we know the number of groups and want the number in each group, or when we know the number in each group and want the number of groups. 🧺",
    sections: [
      { icon: "1️⃣", h: "How many in each group?", html: `<p>15 balloons shared among 3 children → 15 ÷ 3 = 5 each.</p>` },
      { icon: "2️⃣", h: "How many groups?", html: `<p>15 balloons, 5 for each child → 15 ÷ 5 = 3 children.</p><div class="tip">💡 In both cases we divide the total by the number we know.</div>` }
    ],
    terms: [{ t: "total", d: "all the items." }, { t: "number of groups", d: "how many groups." }, { t: "number in each group", d: "how many items in one group." }],
    levels: [
      { name: "Concepts", questions: [
        C("15 balloons shared among 3 children. We want:", ["balloons for each child", "the number of children", "the total", "nothing"]), C("15 balloons, 5 for each child. We want:", ["the number of children", "balloons for each child", "the total", "nothing"]),
        C("In both cases we divide:", ["the total by the known number", "the known number by the total", "we add", "we multiply"]), T("20 ÷ 4 = 5 can mean 4 groups with 5 in each.", true),
        T("20 ÷ 4 = 5 can also mean groups of 4, so 5 groups.", true), T("To find the total we divide.", false), C("6 boxes with 4 balls each. To find the total:", ["6 × 4", "6 ÷ 4", "6 + 4", "6 − 4"]),
        C("24 balls in 6 equal boxes. In each box:", ["4", "6", "18", "30"]), C("24 balls, 4 in each box. Number of boxes:", ["6", "4", "20", "28"]), T("Division helps us solve sharing and grouping problems.", true)
      ]},
      { name: "How many in each?", questions: [S(15, 3, "balloons"), S(28, 4, "pens"), S(36, 6, "apples"), S(40, 5, "notebooks"), S(21, 7, "roses"), S(18, 2, "pieces"), S(45, 9, "balls"), S(32, 8, "beads"), S(54, 6, "books"), S(30, 10, "pounds")] },
      { name: "How many groups?", questions: [G(15, 5, "balloons"), G(28, 7, "pens"), G(36, 4, "apples"), G(40, 8, "notebooks"), G(21, 3, "roses"), G(18, 9, "pieces"), G(45, 5, "balls"), G(32, 4, "beads"), G(54, 9, "books"), G(30, 3, "pounds")] },
      { name: "Choose the operation", questions: [
        C("5 plates with 6 cakes each. Total cakes:", ["5 × 6", "30 ÷ 5", "5 + 6", "6 − 5"]), C("30 cakes on 5 plates equally. Cakes on each plate:", ["30 ÷ 5", "30 × 5", "30 − 5", "30 + 5"]),
        C("30 cakes, 6 on each plate. Number of plates:", ["30 ÷ 6", "30 × 6", "30 + 6", "6 ÷ 30"]), C("Ahmed has 12 pens and his brother 8. Total:", ["12 + 8", "12 × 8", "12 ÷ 8", "12 − 8"]),
        C("Sara has LE 20 and spends 7. Left:", ["20 − 7", "20 + 7", "20 ÷ 7", "20 × 7"]), C("A ball costs LE 9. Cost of 4 balls:", ["9 × 4", "9 ÷ 4", "9 + 4", "9 − 4"]),
        C("4 balls cost LE 36. One ball costs:", ["36 ÷ 4", "36 × 4", "36 − 4", "36 + 4"]), C("Each car has 4 wheels. 28 wheels. How many cars?", ["28 ÷ 4", "28 × 4", "28 + 4", "28 − 4"]),
        C("7 days in a week. Days in 3 weeks:", ["7 × 3", "7 ÷ 3", "7 + 3", "7 − 3"]), C("21 days. How many weeks?", ["21 ÷ 7", "21 × 7", "21 − 7", "21 + 7"])
      ]},
      { name: "Word problems 1", questions: [
        M("32 pupils, 4 in each group. Groups:", 8, [4, 28]), M("32 pupils in 4 equal teams. Each team:", 8, [4, 36]), M("48 eggs, 6 in each carton. Cartons:", 8, [6, 42]),
        M("Khaled has LE 35. A book costs LE 7. Books:", 5, [7, 28]), M("A taxi takes 4 riders. Taxis for 24 riders:", 6, [4, 20]), M("72 flowers in 9 equal bunches. Each bunch:", 8, [9, 63]),
        M("27 beads, 9 for each bracelet. Bracelets:", 3, [9, 18]), M("63 trees, 7 in each row. Rows:", 9, [7, 56]), M("50 cards shared by 5 friends. Each gets:", 10, [5, 45]), M("16 chocolates, 2 for each friend. Friends:", 8, [2, 14])
      ]},
      { name: "Word problems 2", questions: [
        M("40 seats in 10 equal rows. Each row:", 4, [10, 30]), M("81 oranges, 9 in each bag. Bags:", 9, [8, 72]), M("60 chairs in 6 rows. Each row:", 10, [6, 54]),
        M("A glass of juice needs 3 oranges. Glasses from 18 oranges:", 6, [3, 15]), M("1 kg costs LE 8. How many kg for LE 56?", 7, [8, 48]), M("A spider has 8 legs. Spiders with 40 legs:", 5, [8, 32]),
        M("A cat has 4 legs. Cats with 20 legs:", 5, [4, 16]), M("12 crayons shared by 3 friends. Each gets:", 4, [3, 9]), M("A 49 cm ribbon cut into 7 equal parts. Each part:", 7, [42, 8]), M("LE 90 shared by 9 brothers. Each gets:", 10, [9, 81])
      ]},
      { name: "Which problem?", questions: [
        C("Which problem is solved by 18 ÷ 3?", ["18 pens shared among 3 pupils", "3 boxes with 18 each", "18 pens and 3 more", "18 pens, 3 lost"]), C("Which problem is solved by 4 × 5?", ["4 boxes with 5 pens each", "20 pens in 4 boxes", "4 pens and 5 more", "5 pens, 4 lost"]),
        C("Which problem is solved by 24 ÷ 6?", ["24 pupils, 6 in each group. How many groups?", "6 groups of 24", "24 + 6", "24 − 6"]), C("10 bags with 3 apples each. Operation:", ["10 × 3", "10 ÷ 3", "10 + 3", "10 − 3"]),
        C("30 apples in bags of 3. Operation:", ["30 ÷ 3", "30 × 3", "30 + 3", "30 − 3"]), T("16 ÷ 4 can be: 16 eggs in 4 boxes, 4 in each.", true), T("'5 children each have 4 balloons' is solved by division.", false),
        T("'20 balloons shared by 5 children' is solved by division.", true), T("'Ali has 9 pens and gives 3 away' is solved by subtraction.", true), T("'7 days a week, how many days in 4 weeks?' is solved by division.", false)
      ]},
      { name: "True or false", questions: [T("24 ÷ 4 = 6", true), T("35 ÷ 5 = 6", false), T("63 ÷ 7 = 9", true), T("48 ÷ 6 = 8", true), T("27 ÷ 3 = 8", false), T("60 ÷ 10 = 6", true), T("56 ÷ 8 = 7", true), T("42 ÷ 7 = 7", false), T("72 ÷ 9 = 8", true), T("40 ÷ 8 = 5", true)] },
      { name: "Complete", questions: [M("? groups × 5 = 35", 7, [5, 30]), M("6 groups × ? = 42", 7, [6, 36]), M("? ÷ 3 = 9", 27, [12, 6]), M("? ÷ 5 = 8", 40, [13, 3]), M("64 ÷ ? = 8", 8, [7, 56]), M("4 groups × ? = 36", 9, [4, 32]), M("? × 9 = 54", 6, [9, 45]), M("100 ÷ 10 = ?", 10, [90, 1]), M("? ÷ 7 = 7", 49, [14, 1]), M("? ÷ 2 = 9", 18, [11, 7])] },
      { name: "Challenge", questions: [
        M("24 sweets. Ahmed ate 4 and shared the rest among 5 friends. Each friend gets:", 4, [5, 20]), M("Dad bought 3 boxes of 8 pens and shared them among 6 children. Each gets:", 4, [6, 24]),
        M("Mona has LE 45 and her sister LE 27. They buy books at LE 9 each. Books:", 8, [9, 72]), M("(56 ÷ 7) + (48 ÷ 6) = ?", 16, [8, 15]), M("(81 ÷ 9) − (40 ÷ 8) = ?", 4, [9, 5]),
        M("? ÷ 8 = 6", 48, [14, 2]), M("70 ÷ ? = 7", 10, [7, 63]), C("Which is greater: 63 ÷ 9 or 48 ÷ 8?", ["63 ÷ 9", "48 ÷ 8", "equal", "can't tell"]),
        M("36 pupils, half are girls. Girls in 3 equal groups. Each group:", 6, [12, 18]), T("Total = number of groups × number in each group.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-3-3", lang: "en", title: "Division to Compare",
    intro: "Ahmed has 12 pens and Ali has 3. How many times as many pens does Ahmed have? We use division to compare: 'how many times as many'. 📊",
    sections: [
      { icon: "📊", h: "Comparing with division", html: `<p>To find how many times as many, divide the bigger number by the smaller: 12 ÷ 3 = 4. Ahmed has <b>4 times as many</b> pens.</p>` },
      { icon: "🔁", h: "Finding a number", html: `<ul><li>Sara has 5 balls; Mona has 3 times as many → 5 × 3 = 15.</li><li>Hany has LE 24, 4 times as much as Rami → 24 ÷ 4 = 6.</li></ul><div class="tip">⚠️ "How many more" means subtract. "How many times as many" means divide or multiply.</div>` }
    ],
    terms: [{ t: "times as many", d: "multiply or divide to compare." }, { t: "difference", d: "how many more (subtract)." }, { t: "double", d: "2 times as many." }],
    levels: [
      { name: "Concepts", questions: [
        C("To find how many times 12 is as big as 3:", ["12 ÷ 3", "12 − 3", "12 + 3", "12 × 3"]), C("To find how many more 12 is than 3:", ["12 − 3", "12 ÷ 3", "12 × 3", "12 + 3"]),
        C("3 times as many as 5 =", ["15", "8", "2", "53"]), T("12 is 4 times as many as 3.", true), T("20 is 5 times as many as 5.", false), T("To find 'times as many' of a number, we multiply.", true),
        C("18 is how many times as many as 6?", ["3", "12", "24", "6"]), C("12 is more than 3 by:", ["9", "4", "15", "36"]), T("Double a number = the number × 2.", true), C("Double 7:", ["14", "9", "5", "49"])
      ]},
      { name: "How many times?", questions: [X(12, 3, "Ahmed", "Ali"), X(20, 4, "Mona", "Hoda"), X(18, 6, "Sami", "Rami"), X(24, 8, "Lina", "Reem"), X(35, 5, "Karim", "Basem"), X(16, 2, "Mariam", "Salma"), X(27, 9, "Youssef", "Ziad"), X(42, 7, "Nour", "Jana"), X(30, 10, "Omar", "Hassan"), X(36, 4, "Hala", "Dina")] },
      { name: "Times as many", questions: [TOT(5, 3, "Mona", "Sara"), TOT(4, 6, "Ali", "Ahmed"), TOT(7, 2, "Reem", "Hoda"), TOT(6, 4, "Karim", "Mazen"), TOT(8, 3, "Ziad", "Youssef"), TOT(9, 2, "Nour", "Jana"), TOT(3, 7, "Sami", "Rami"), TOT(10, 5, "Omar", "Hassan"), TOT(5, 9, "Hala", "Dina"), TOT(7, 4, "Lina", "Menna")] },
      { name: "Find the smaller", questions: [[24, 4], [30, 3], [40, 5], [18, 2], [56, 7], [45, 9], [48, 6], [36, 4], [63, 9], [80, 10]].map(([a, k], i) => M(`Child ${i + 1} has LE ${a}, which is ${k} times as much as a friend. How much does the friend have?`, a / k, [a - k, a * k])) },
      { name: "More or times?", questions: [
        M("Ahmed has 15 balls and Ali 5. How many more does Ahmed have?", 10, [3, 20]), M("Ahmed has 15 balls and Ali 5. How many times as many?", 3, [10, 20]),
        M("A tree is 24 m tall, a bush 3 m. How many times as tall is the tree?", 8, [21, 27]), M("…How many meters taller is the tree?", 21, [8, 27]),
        M("Dad is 36 and his son is 9. How many times as old is Dad?", 4, [27, 45]), M("…How many years older is Dad?", 27, [4, 45]),
        M("A book costs LE 40 and a pen LE 5. How many times as much is the book?", 8, [35, 45]), M("…How much more does the book cost?", 35, [8, 45]),
        C("'How many more' is solved by:", ["subtraction", "division", "multiplication", "addition"]), C("'How many times as many' is solved by:", ["division", "subtraction", "addition", "multiplication only"])
      ]},
      { name: "Word problems", questions: [
        M("Ziad read 8 pages and his sister read double. Pages she read:", 16, [10, 4]), M("Hassan collected 28 shells and his brother 7. How many times as many did Hassan collect?", 4, [21, 35]),
        M("A farm has 6 cows and 5 times as many sheep. Sheep:", 30, [11, 1]), M("Mona has LE 60, 6 times as much as her sister. Her sister has:", 10, [54, 66]),
        M("A building is 45 m and a house 9 m. How many times as tall?", 5, [36, 54]), M("A club has 72 balls and another 8. How many times as many?", 9, [64, 80]),
        M("Ali ran 7 laps and Omar ran 3 times as many. Omar's laps:", 21, [10, 4]), M("A book has 90 pages and a notebook 10. How many times as many?", 9, [80, 100]),
        M("A bike costs LE 100 and a ball LE 10. How many times as much?", 10, [90, 110]), M("A farmer planted 8 trees, his neighbor 4 times as many. Neighbor's trees:", 32, [12, 2])
      ]},
      { name: "True or false", questions: [T("21 is 3 times as many as 7.", true), T("40 is 4 times as many as 8.", false), T("Double 9 = 18.", true), T("4 times 6 = 10.", false), T("To find how many times, we divide.", true), T("To find the difference, we divide.", false), T("50 is 10 times as many as 5.", true), T("3 times 9 = 27.", true), T("48 is 6 times as many as 8.", true), T("Ali has 10, Ahmed has 2: Ali has 5 times as many.", true)] },
      { name: "Compare quotients", questions: [
        C("24 ÷ 4 ☐ 30 ÷ 6", [">", "<", "=", "can't tell"]), C("18 ÷ 3 ☐ 36 ÷ 6", ["=", ">", "<", "can't tell"]), C("49 ÷ 7 ☐ 64 ÷ 8", ["<", ">", "=", "can't tell"]),
        C("40 ÷ 5 ☐ 2 × 4", ["=", ">", "<", "can't tell"]), C("81 ÷ 9 ☐ 3 × 2", [">", "<", "=", "can't tell"]), C("20 ÷ 2 ☐ 5 × 3", ["<", ">", "=", "can't tell"]),
        C("56 ÷ 8 ☐ 63 ÷ 9", ["=", ">", "<", "can't tell"]), C("70 ÷ 10 ☐ 42 ÷ 7", [">", "<", "=", "can't tell"]), C("27 ÷ 3 ☐ 45 ÷ 5", ["=", ">", "<", "can't tell"]), C("12 ÷ 4 ☐ 16 ÷ 2", ["<", ">", "=", "can't tell"])
      ]},
      { name: "Double and half", questions: [M("Double 6:", 12, [8, 3]), M("Double 15:", 30, [17, 25]), M("Double 25:", 50, [27, 35]), M("Half of 10:", 5, [20, 8]), M("Half of 18:", 9, [36, 16]), M("Half of 40:", 20, [80, 38]), M("The number whose double is 14:", 7, [28, 12]), M("The number whose double is 30:", 15, [60, 28]), T("Half a number = the number ÷ 2.", true), T("Double 9 = 11.", false)] },
      { name: "Challenge", questions: [
        M("Rana has 6 pens, Laila 3 times as many, Hoda double Laila. Hoda has:", 36, [18, 12]), M("Ahmed is 8. His father is 5 times as old. Father's age:", 40, [13, 3]),
        M("…How many years older is the father?", 32, [40, 5]), M("A basket has 4 apples and 6 times as many oranges. Total fruit:", 28, [24, 10]),
        M("Karim has LE 54, 9 times as much as his brother. Together they have:", 60, [6, 63]), M("? is 7 times as many as 8", 56, [15, 1]), M("72 is ? times as many as 9", 8, [63, 81]),
        C("Which is true?", ["35 is 5 times as many as 7", "35 is 6 times as many as 7", "35 is 7 times as many as 6", "35 is 4 times as many as 7"]), M("42 is ? times as many as 6", 7, [36, 48]), T("Division helps us compare numbers with 'times as many'.", true)
      ]}
    ]
  });
})();
