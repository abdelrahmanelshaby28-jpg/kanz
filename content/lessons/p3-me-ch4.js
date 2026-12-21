(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const A = (a, b) => M(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 100]);
  const S = (a, b) => M(`${a} − ${b} = ?`, a - b, [a - b + 10, a - b + 100, a - b - 10 >= 0 ? a - b - 10 : a - b + 20]);

  registerLesson({ id: "p3-me-4-1", lang: "en", title: "Adding 3- and 4-Digit Numbers",
    intro: "How do we add 356 + 278? Line up the numbers, add the ones, then the tens, then the hundreds — and don't forget to regroup (carry) when a sum is 10 or more! ➕",
    sections: [
      { icon: "🏠", h: "Place value", html: `<p>In 4,375: ones 5 • tens 7 • hundreds 3 • thousands 4. 4,375 = 4,000 + 300 + 70 + 5.</p>` },
      { icon: "➕", h: "Column addition", html: `<p>356 + 278: ones 6 + 8 = 14 (write 4, carry 1) • tens 5 + 7 + 1 = 13 (write 3, carry 1) • hundreds 3 + 2 + 1 = 6 → <b>634</b>.</p>` },
      { icon: "🎯", h: "Estimate", html: `<p>356 + 278 ≈ 360 + 280 = 640, so 634 makes sense.</p>` }
    ],
    terms: [{ t: "regroup / carry", d: "move 1 to the next place when the sum is 10 or more." }, { t: "place value", d: "the value of a digit by its place." }, { t: "sum", d: "the answer of addition." }],
    levels: [
      { name: "Place value", questions: [
        M("The value of 7 in 4,375:", 70, [7, 700]), M("The value of 4 in 4,375:", 4000, [4, 400]), M("The value of 3 in 4,375:", 300, [3, 30]), M("The ones digit in 2,658:", 8, [5, 6]),
        M("The hundreds digit in 2,658:", 6, [5, 2]), M("3,000 + 400 + 20 + 1 = ?", 3421, [3412, 4321]), M("5,000 + 60 + 7 = ?", 5067, [5607, 567]), M("7,000 + 800 + 9 = ?", 7809, [7890, 789]),
        C("6,204 in words:", ["six thousand, two hundred four", "six hundred twenty-four", "six thousand twenty-four", "six thousand four hundred two"]), T("In 1,999 the thousands digit is 1.", true)
      ]},
      { name: "No regrouping", questions: [A(234, 152), A(421, 315), A(602, 297), A(1234, 4321), A(510, 380), A(3402, 1205), A(143, 726), A(2050, 3940), A(817, 162), A(4321, 2456)] },
      { name: "Regrouping 1", questions: [A(356, 278), A(148, 237), A(469, 325), A(275, 186), A(538, 294), A(627, 188), A(354, 467), A(809, 145), A(246, 579), A(195, 296)] },
      { name: "Regrouping 2", questions: [A(1456, 2378), A(2589, 1347), A(3768, 2154), A(4096, 3807), A(1999, 1001), A(2675, 3486), A(5038, 2967), A(1847, 3265), A(6309, 1792), A(2458, 4567)] },
      { name: "Missing number", questions: [M("? + 200 = 750", 550, [950, 500]), M("400 + ? = 1,000", 600, [1400, 500]), M("1,500 + ? = 2,000", 500, [3500, 1000]), M("? + 350 = 600", 250, [950, 350]), M("2,000 + ? = 5,000", 3000, [7000, 2000]), M("? + 125 = 425", 300, [550, 250]), M("? + 999 = 1,000", 1, [1999, 10]), M("700 + ? = 900", 200, [1600, 300]), M("? + 1,250 = 2,500", 1250, [3750, 1000]), M("3,500 + ? = 4,000", 500, [7500, 1500])] },
      { name: "Estimate", questions: [
        C("Best estimate of 298 + 403:", ["700", "600", "800", "500"]), C("Best estimate of 512 + 189:", ["700", "600", "800", "500"]), C("Best estimate of 1,980 + 3,010:", ["5,000", "4,000", "6,000", "3,000"]),
        C("Best estimate of 699 + 99:", ["800", "700", "900", "600"]), C("356 + 278 is close to:", ["600", "500", "900", "300"]), C("Which sum is more than 1,000?", ["650 + 420", "350 + 420", "450 + 250", "150 + 720"]),
        C("Which sum is less than 500?", ["210 + 180", "310 + 280", "260 + 290", "350 + 200"]), T("Estimating helps check that an answer makes sense.", true), T("501 + 499 = 1,000", true), T("249 + 251 = 600", false)
      ]},
      { name: "Word problems", questions: [
        M("A school has 345 boys and 278 girls. Total pupils:", 623, [613, 523]), M("Karim read 128 pages, then 196 pages. Total:", 324, [314, 224]), M("A fridge costs LE 3,450 and a washer LE 2,875. Together:", 6325, [6225, 5325]),
        M("A library has 1,245 Arabic and 867 English books. Total:", 2112, [2012, 2102]), M("2,368 visitors on Saturday and 1,754 on Sunday. Total:", 4122, [4022, 3122]), M("A train went 465 km then 378 km. Total:", 843, [833, 743]),
        M("A farm has 1,560 chickens and 895 ducks. Total:", 2455, [2355, 2445]), M("Ahmed saved LE 675 and his sister LE 548. Total:", 1223, [1123, 1213]), M("4,250 fans of one team and 3,875 of another. Total:", 8125, [8025, 7125]), M("999 pens plus 1 pen:", 1000, [990, 1100])
      ]},
      { name: "True or false", questions: [T("356 + 278 = 634", true), T("148 + 237 = 375", false), T("1,456 + 2,378 = 3,834", true), T("500 + 500 = 1,000", true), T("275 + 186 = 361", false), T("2,589 + 1,347 = 3,936", true), T("8 + 7 ones: write 5 and carry 1.", true), T("We start column addition with the hundreds.", false), T("999 + 1 = 1,000", true), T("4,096 + 3,807 = 7,803", false)] },
      { name: "Find the mistake", questions: [
        C("Ali wrote 356 + 278 = 524 (forgot to carry). Correct:", ["634", "524", "624", "534"]), C("Mona wrote 148 + 237 = 3,715 (wrote 15 in the ones). Correct:", ["385", "3,715", "375", "485"]),
        C("The first step in column addition:", ["add the ones", "add the hundreds", "add the thousands", "add the tens"]), C("If the ones add to 13:", ["write 3, carry 1", "write 13", "write 1, carry 3", "ignore it"]),
        A(789, 211), A(1550, 1450), A(678, 322), T("We carry to the next place.", true), T("We write ones under ones in column addition.", true), C("Sami added 245 + 1,320 without lining up and got 3,770. Correct:", ["1,565", "3,770", "1,465", "1,575"])
      ]},
      { name: "Challenge", questions: [
        M("The greatest 3-digit number + 1 = ?", 1000, [999, 1001]), M("The smallest 4-digit number:", 1000, [999, 1111]), M("The greatest 4-digit number:", 9999, [9000, 1000]), M("250 + 250 + 250 + 250 = ?", 1000, [750, 1250]),
        M("125 + 375 + 500 = ?", 1000, [900, 1100]), M("1,234 + 4,321 + 1,111 = ?", 6666, [5555, 6556]), M("Two numbers add to 900. One is 345. The other:", 555, [545, 1245]),
        M("I am a number. Add 450 to me and get 1,000. Who am I?", 550, [1450, 450]), C("Which two numbers add to 1,000?", ["625 and 375", "625 and 475", "550 and 550", "300 and 600"]), T("2,500 + 2,500 = 5,000", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-4-2", lang: "en", title: "Subtracting 3- and 4-Digit Numbers",
    intro: "How do we subtract 532 − 278? Subtract the ones first, and if the top digit is smaller, regroup (borrow) from the next place! ➖",
    sections: [
      { icon: "➖", h: "Column subtraction", html: `<p>532 − 278: ones 2 < 8 → regroup: 12 − 8 = 4 • tens 2 < 7 → regroup: 12 − 7 = 5 • hundreds 4 − 2 = 2 → <b>254</b>.</p>` },
      { icon: "✅", h: "Check", html: `<p>Check with addition: 254 + 278 = 532 ✔️</p><div class="tip">⚠️ Regrouping across zeros: 600 = 5 hundreds, 9 tens and 10 ones.</div>` }
    ],
    terms: [{ t: "regroup / borrow", d: "take 1 from the next place so the digit becomes +10." }, { t: "difference", d: "the answer of subtraction." }, { t: "check", d: "difference + number subtracted = starting number." }],
    levels: [
      { name: "Concepts", questions: [
        C("Column subtraction starts with the:", ["ones", "hundreds", "thousands", "tens"]), C("If the top ones digit is smaller:", ["regroup from the tens", "swap the digits", "write 0", "stop"]),
        C("The answer of subtraction is the:", ["difference", "sum", "product", "quotient"]), C("We check subtraction with:", ["addition", "multiplication", "division", "subtraction again"]),
        T("532 − 278 = 254", true), T("When we regroup, the top digit becomes +10.", true), T("We write the smaller number on top.", false), T("254 + 278 = 532 checks the answer.", true), T("Any number − 0 = the same number.", true), T("Any number − itself = 1.", false)
      ]},
      { name: "No regrouping", questions: [S(586, 243), S(975, 452), S(768, 325), S(4589, 2341), S(899, 456), S(6748, 3527), S(457, 132), S(9876, 5432), S(694, 271), S(3857, 1624)] },
      { name: "Regrouping 1", questions: [S(532, 278), S(421, 186), S(752, 387), S(630, 254), S(814, 527), S(905, 368), S(643, 279), S(720, 456), S(561, 293), S(832, 465)] },
      { name: "Regrouping 2", questions: [S(4325, 1678), S(5000, 2346), S(3210, 1987), S(7004, 2568), S(6153, 3874), S(2000, 999), S(8406, 4597), S(5321, 2789), S(9000, 4321), S(4562, 1873)] },
      { name: "Across zeros", questions: [S(600, 245), S(500, 123), S(700, 358), S(1000, 456), S(800, 299), S(400, 175), S(3000, 1250), S(900, 501), S(2000, 1), S(1000, 999)] },
      { name: "Missing number", questions: [M("? − 250 = 400", 650, [150, 600]), M("900 − ? = 350", 550, [1250, 650]), M("? − 1,000 = 2,500", 3500, [1500, 3000]), M("1,000 − ? = 400", 600, [1400, 500]), M("? − 125 = 375", 500, [250, 400]), M("750 − ? = 250", 500, [1000, 400]), M("The difference between 800 and 350:", 450, [1150, 550]), M("The difference between 2,000 and 750:", 1250, [2750, 1350]), T("If 900 − 350 = 550, then 550 + 350 = 900.", true), T("If 700 − 200 = 500, then 500 − 200 = 700.", false)] },
      { name: "Word problems", questions: [
        M("A library has 845 books; pupils borrowed 378. Left:", 467, [477, 367]), M("Sami had LE 1,000 and bought a bike for LE 675. Left:", 325, [425, 335]), M("A farm had 2,450 trees; 875 were cut. Left:", 1575, [1675, 1585]),
        M("A TV costs LE 4,500 and a phone LE 2,750. Difference:", 1750, [1850, 2250]), M("932 pupils, 457 are boys. Girls:", 475, [485, 575]), M("A train went 650 km of a 1,200 km trip. Left:", 550, [650, 450]),
        M("A tank had 3,000 L; 1,265 L were used. Left:", 1735, [1835, 1745]), M("A book has 512 pages; I read 289. Left:", 223, [233, 323]), M("A tower is 187 m and a house 12 m. Difference:", 175, [185, 165]), M("Grandpa was born in 1958 and Dad in 1985. Difference in years:", 27, [37, 33])
      ]},
      { name: "True or false", questions: [T("421 − 186 = 235", true), T("752 − 387 = 375", false), T("1,000 − 456 = 544", true), T("600 − 245 = 355", true), T("5,000 − 2,346 = 2,754", false), T("9,000 − 4,321 = 4,679", true), T("800 − 299 = 501", true), T("4,325 − 1,678 = 2,647", true), T("643 − 279 = 374", false), T("2,000 − 999 = 1,001", true)] },
      { name: "Find the mistake", questions: [
        C("Ali wrote 532 − 278 = 346 (subtracted smaller from bigger in each place). Correct:", ["254", "346", "264", "354"]), C("Mona wrote 600 − 245 = 465. Correct:", ["355", "465", "445", "365"]),
        C("Ahmed wrote 1,000 − 1 = 909. Correct:", ["999", "909", "990", "1,001"]), C("In 905 − 368, ones 5 < 8 and the tens digit is 0. We regroup from the:", ["hundreds", "thousands", "no regrouping", "ones"]),
        S(1000, 1), S(5050, 2525), S(7777, 3888), T("Subtraction is not commutative: 500 − 200 ≠ 200 − 500.", true), T("We check 830 − 470 = 360 by adding 360 + 470.", true), T("After regrouping 905: 8 hundreds, 9 tens, 15 ones.", true)
      ]},
      { name: "Challenge", questions: [
        M("Greatest 4-digit number − smallest 4-digit number = ?", 8999, [9000, 8899]), M("1,000 − 250 − 250 = ?", 500, [750, 250]), M("Mona had LE 2,000, spent 750 then 480. Left:", 770, [1250, 870]),
        M("A bus had 45 riders; 18 got off and 12 got on. Now:", 39, [27, 51]), M("A number minus 365 is 635. The number:", 1000, [270, 900]), M("(800 + 200) − 650 = ?", 350, [450, 1650]), M("5,000 − (1,500 + 1,500) = ?", 2000, [3500, 8000]),
        C("Which has a difference of 250?", ["1,000 − 750", "1,000 − 250", "500 − 150", "600 − 250"]), C("Which is greater: 900 − 450 or 1,000 − 600?", ["900 − 450", "1,000 − 600", "equal", "can't tell"]), T("Addition and subtraction are inverse operations.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-4-3", lang: "en", title: "Addition and Subtraction Word Problems",
    intro: "Is it addition or subtraction? Read carefully, look for key words, solve, and check! 🕵️",
    sections: [
      { icon: "🔑", h: "Key words", html: `<ul><li><b>Add:</b> total, in all, altogether, sum, more joined.</li><li><b>Subtract:</b> left, difference, how many more, how many fewer, gave away, spent, sold, ate.</li></ul>` },
      { icon: "🪜", h: "Two-step problems", html: `<p>Ali has LE 500. He buys a book for 120 and a pen for 35. Left = 500 − (120 + 35) = 345.</p>` }
    ],
    terms: [{ t: "key words", d: "words that tell us the operation." }, { t: "two-step problem", d: "needs two operations." }, { t: "reasonable", d: "an answer that makes sense." }],
    levels: [
      { name: "Choose the operation", questions: [
        C("'What is the total?' needs:", ["addition", "subtraction", "multiplication", "division"]), C("'How many are left?' needs:", ["subtraction", "addition", "multiplication", "division"]),
        C("'How many more?' needs:", ["subtraction", "addition", "multiplication", "division"]), C("'How many altogether?' needs:", ["addition", "subtraction", "division", "multiplication"]),
        C("'He sold some. How many are left?' needs:", ["subtraction", "addition", "multiplication", "division"]), C("'What is the difference?' needs:", ["subtraction", "addition", "multiplication", "division"]),
        C("'He bought some more. How many in all?' needs:", ["addition", "subtraction", "division", "multiplication"]), C("'She spent some money. How much is left?' needs:", ["subtraction", "addition", "multiplication", "division"]),
        T("'In all' usually means add.", true), T("'Left' usually means add.", false)
      ]},
      { name: "Addition", questions: [
        M("356 orange trees and 248 lemon trees. Total:", 604, [594, 504]), M("Salma read 175 pages then 238. Total:", 413, [403, 313]), M("Shoes LE 345 and a bag LE 289. Together:", 634, [624, 534]),
        M("1,250 km there and 1,250 km back. Total:", 2500, [2400, 1250]), M("487 pupils and 39 teachers. Total:", 526, [516, 426]), M("A team scored 1,368 then 2,745 points. Total:", 4113, [4013, 4103]),
        M("A library had 2,500 stories and got 750 more. Now:", 3250, [3150, 1750]), M("Ali saved LE 640, his sister LE 385. Together:", 1025, [925, 1015]), M("1,875 morning visitors and 2,368 evening visitors. Total:", 4243, [4143, 4233]), M("A watermelon 3,450 g and a melon 1,650 g. Together:", 5100, [5000, 4100])
      ]},
      { name: "Subtraction", questions: [
        M("Hoda had LE 750 and spent 285. Left:", 465, [475, 365]), M("1,500 chickens; 678 sold. Left:", 822, [832, 922]), M("A bike LE 2,350 and a skateboard LE 875. Difference:", 1475, [1575, 1485]),
        M("A 420-page book; 168 read. Left:", 252, [262, 352]), M("A 5,000 L tank; 2,375 L used. Left:", 2625, [2725, 2635]), M("A tree is 125 years old, another 87. Difference:", 38, [48, 42]),
        M("A baker made 900 loaves and sold 645. Left:", 255, [265, 355]), M("812 pupils, 397 boys. Girls:", 415, [425, 515]), M("A mountain is 2,629 m. A climber went up 1,850 m. Left:", 779, [789, 879]), M("Sami has LE 1,000 and Rami LE 785. How much more does Sami have?", 215, [225, 315])
      ]},
      { name: "Two steps 1", questions: [
        M("Ali has LE 500, buys a book for 120 and a pen for 35. Left:", 345, [380, 465]), M("A bus had 48 riders; 15 got off, 22 got on. Now:", 55, [33, 41]),
        M("A seller had 650 balls, sold 275, bought 180. Now:", 555, [375, 735]), M("Youssef read 125 pages Saturday and 148 Sunday of a 400-page book. Left:", 127, [273, 137]),
        M("Mona had LE 1,200, gave 350 to her brother, got 200 from Mom. Now:", 1050, [850, 1350]), M("A library had 2,000 books; 640 borrowed, 280 returned. Now:", 1640, [1360, 1080]),
        M("Two classes gave LE 345 and 278. The goal is 1,000. Still needed:", 377, [623, 387]), M("A TV costs 3,500. Dad paid 2,000 then 1,000. Left to pay:", 500, [1500, 1000]),
        M("870 trees; 230 planted, 150 cut. Now:", 950, [790, 1100]), M("Reem collected 256 shells and her sister 189; they gave away 45. Now:", 400, [445, 490])
      ]},
      { name: "Two steps 2", questions: [
        M("Ahmed bought a shirt for 175 and trousers for 250 and paid 500. Change:", 75, [425, 85]), M("A family drove 320 km then 285 km of a 900 km trip. Left:", 295, [605, 305]),
        M("Karim has LE 600 and Mazen 450. They buy a ball for 800. Left together:", 250, [1050, 350]), M("A 2,500 g bag: a 450 g book out, a 300 g book in. Now:", 2350, [2650, 2050]),
        M("3,000 seats; 1,250 then 875 people sat. Empty seats:", 875, [2125, 1750]), M("Salma saved 125 in January and 175 in February; she wants 500. Still needed:", 200, [300, 250]),
        M("A factory made 4,500 toys, sold 2,250, 125 broke. Left:", 2125, [2250, 2375]), M("Hassan had LE 1,000, bought shoes for 385 and a bag for 290. Left:", 325, [675, 425]),
        M("750 seats; 420 boys and 280 girls came. Empty:", 50, [700, 150]), M("A farmer picked 1,240 and 1,360 oranges and sold 2,000. Left:", 600, [2600, 500])
      ]},
      { name: "Reasonable?", questions: [
        C("Ali has 300, spends 120. A reasonable answer for what is left:", ["180", "420", "300", "500"]), C("35 pupils and 5 more join. A reasonable answer:", ["40", "30", "350", "5"]),
        C("A child got 750 − 250 = 1,000. Reasonable?", ["No; subtraction gives less than 750", "Yes", "Can't tell", "Yes, it's big"]), C("A child got 400 + 300 = 100. Reasonable?", ["No; addition gives more than 400", "Yes", "Can't tell", "Yes, it's small"]),
        T("In subtraction, the difference is not more than the starting number.", true), T("In addition, the sum is at least as big as each addend.", true), T("498 + 302 ≈ 800", true), T("1,005 − 497 ≈ 1,500", false),
        C("Best estimate of 1,998 − 1,003:", ["1,000", "3,000", "2,000", "500"]), C("Best estimate of 2,499 + 2,501:", ["5,000", "4,000", "6,000", "2,500"])
      ]},
      { name: "Key words", questions: [
        C("'gave his friend' means:", ["subtract", "add", "multiply", "divide"]), C("'added to' means:", ["add", "subtract", "divide", "multiply"]), C("'ate some' means:", ["subtract", "add", "multiply", "divide"]),
        C("'the number increased' means:", ["add", "subtract", "divide", "multiply"]), C("'some were broken' means:", ["subtract", "add", "multiply", "divide"]), C("'joined them' means:", ["add", "subtract", "divide", "multiply"]),
        C("'got off the bus' means:", ["subtract", "add", "multiply", "divide"]), C("'got on the bus' means:", ["add", "subtract", "divide", "multiply"]), T("'How many fewer' means subtract.", true), T("'Altogether' means subtract.", false)
      ]},
      { name: "Missing number", questions: [
        M("Sara had ?; she spent 150 and has 350 left. She had:", 500, [200, 450]), M("A basket had ? apples; 25 were added to make 60. It had:", 35, [85, 45]), M("A bus had ? riders; 12 got off, 30 are left. It had:", 42, [18, 32]),
        M("I read ? pages, then 40 more, 100 in all. First I read:", 60, [140, 50]), M("? − 275 = 525", 800, [250, 700]), M("? + 375 = 1,000", 625, [1375, 725]), M("1,500 − ? = 750", 750, [2250, 850]),
        M("? − 1,250 = 1,250", 2500, [0, 2000]), M("650 + ? = 900", 250, [1550, 350]), M("600 + ? = 1,000", 400, [1600, 500])
      ]},
      { name: "True or false", questions: [T("Hoda had 750, spent 285, has 465 left.", true), T("356 + 248 = 594", false), T("500 − (120 + 35) = 345", true), T("48 − 15 + 22 = 55", true), T("1,000 − 785 = 315", false), T("2,000 − 640 + 280 = 1,640", true), T("175 + 250 = 425", true), T("900 − 645 = 255", true), T("3,000 − 1,250 − 875 = 875", true), T("1,240 + 1,360 = 2,500", false)] },
      { name: "Challenge", questions: [
        M("Two numbers add to 1,000 and their difference is 200. The bigger:", 600, [400, 800]), M("…The smaller:", 400, [600, 200]), M("Ali has 3 times as much as his brother, who has 150. Together:", 600, [450, 300]),
        M("Pattern: 1,000 – 1,250 – 1,500 – ?", 1750, [2000, 1600]), M("Pattern: 5,000 – 4,500 – 4,000 – ?", 3500, [3000, 4500]), M("40 pupils: 18 like football, 12 like drawing, the rest like reading. Reading:", 10, [30, 22]),
        M("Mom bought 3 things for 125, 250 and 75 and paid 500. Change:", 50, [450, 150]), M("? + 245 = 1,000 − 255", 500, [745, 245]),
        C("Which problem is solved by 600 − 250?", ["Mona had 600 and spent 250", "Mona had 600 and got 250", "600 pupils in 250 classes", "250 books then 600"]), T("Checking the answer is an important step.", true)
      ]}
    ]
  });
})();
