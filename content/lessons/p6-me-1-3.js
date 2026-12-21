(function () {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const F = (a, b) => {
    const g = gcd(a, b);
    const o = [`${g}(${a / g} + ${b / g})`];
    [`${a / g}(${g} + ${b / g})`, `${g}(${a} + ${b})`, `${g + 1}(${a / g} + ${b / g})`, `${g}(${a / g} + ${b / g + 1})`].forEach(x => { if (o.length < 4 && !o.includes(x)) o.push(x); });
    return { q: `Write ${a} + ${b} using the GCF:`, o, e: `GCF = ${g}; ${a} = ${g} × ${a / g}, ${b} = ${g} × ${b / g}.` };
  };
  registerLesson({
    id: "p6-me-1-3",
    lang: "en",
    title: "Writing Expressions Using the GCF",
    intro: "36 + 48 can be written as 12 × (3 + 4)! Using the GCF and the distributive property, we can rewrite sums of whole numbers and solve real problems with equal groups.",
    sections: [
      {
        icon: "🧩", h: "The distributive property",
        html: `<p>a × (b + c) = a × b + a × c</p>
        <p>Example: 6 × (2 + 5) = 6 × 2 + 6 × 5 = 12 + 30 = 42.</p>`
      },
      {
        icon: "✍️", h: "Writing a sum as GCF × (sum)",
        html: `<ol>
          <li>Find the GCF of the two numbers.</li>
          <li>Divide each number by the GCF.</li>
          <li>Write: GCF × (first quotient + second quotient).</li>
        </ol>
        <p><b>Example:</b> 36 + 48 → GCF = 12 → 36 ÷ 12 = 3, 48 ÷ 12 = 4 → <b>36 + 48 = 12(3 + 4)</b>.</p>
        <div class="tip">💡 Check: 12 × 7 = 84 = 36 + 48 ✔. The numbers inside the brackets have no common factor except 1.</div>`
      },
      {
        icon: "🍪", h: "Real-world meaning",
        html: `<p>24 chocolate cookies and 40 vanilla cookies are put into the greatest number of identical boxes: GCF(24, 40) = 8 → 24 + 40 = 8(3 + 5). So <b>8 boxes</b>, each with 3 chocolate and 5 vanilla cookies.</p>`
      }
    ],
    terms: [
      { t: "distributive property", d: "a(b + c) = ab + ac." },
      { t: "GCF", d: "the greatest common factor." },
      { t: "expression", d: "numbers and operations without an equals sign." },
      { t: "factor out", d: "take the common factor outside brackets." },
      { t: "identical groups", d: "groups that are exactly the same." }
    ],
    levels: [
      { name: "Distributive property", questions: [
        M("6 × (2 + 5) = ?", 42, [17, 35], "12 + 30."),
        M("4 × (3 + 7) = ?", 40, [19, 28], "12 + 28."),
        M("5 × (8 + 2) = ?", 50, [15, 42], "40 + 10."),
        M("9 × (10 + 1) = ?", 99, [91, 90], "90 + 9."),
        M("7 × (4 + 6) = ?", 70, [34, 58], "28 + 42."),
        { q: "3 × (4 + 5) equals…", o: ["3 × 4 + 3 × 5", "3 × 4 + 5", "3 + 4 + 5", "3 × 4 × 5"], e: "Distributive." },
        { q: "8 × 6 + 8 × 4 equals…", o: ["8 × (6 + 4)", "8 + (6 × 4)", "16 × 10", "8 × 6 × 4"], e: "Distributive." },
        { q: "The distributive property: a(b + c) = …", o: ["ab + ac", "ab + c", "a + bc", "abc"], e: "Rule." },
        M("12 × 13 = 12 × 10 + 12 × ?", 3, [13, 10], "13 = 10 + 3."),
        { q: "5 × (2 + 3) = 5 × 2 + 3", t: false, e: "= 5 × 2 + 5 × 3." }
      ]},
      { name: "Rewrite with GCF 1", questions: [F(36, 48), F(12, 18), F(20, 30), F(24, 40), F(15, 25), F(16, 28), F(27, 45), F(14, 35), F(32, 48), F(18, 42)] },
      { name: "Rewrite with GCF 2", questions: [F(10, 15), F(22, 33), F(40, 56), F(21, 49), F(26, 39), F(60, 84), F(45, 75), F(8, 20), F(50, 70), F(63, 81)] },
      { name: "Missing numbers", questions: [
        M("24 + 36 = 12(2 + □), □ = ?", 3, [4, 12], "36 ÷ 12."),
        M("30 + 45 = □(2 + 3), □ = ?", 15, [5, 30], "GCF."),
        M("18 + 27 = 9(□ + 3), □ = ?", 2, [3, 9], "18 ÷ 9."),
        M("40 + 64 = 8(5 + □), □ = ?", 8, [6, 4], "64 ÷ 8."),
        M("56 + 72 = □(7 + 9), □ = ?", 8, [4, 16], "GCF."),
        M("35 + 21 = 7(□ + 3), □ = ?", 5, [7, 3], "35 ÷ 7."),
        M("44 + 66 = 22(2 + □), □ = ?", 3, [4, 6], "66 ÷ 22."),
        M("90 + 60 = 30(□ + 2), □ = ?", 3, [2, 6], "90 ÷ 30."),
        M("16 + 40 = □(2 + 5), □ = ?", 8, [4, 2], "GCF."),
        M("75 + 100 = 25(3 + □), □ = ?", 4, [5, 25], "100 ÷ 25.")
      ]},
      { name: "Check the expression", questions: [
        { q: "36 + 48 = 12(3 + 4)", t: true, e: "12 × 7 = 84." },
        { q: "20 + 30 = 5(4 + 6) uses the GCF.", t: false, e: "GCF is 10: 10(2 + 3)." },
        { q: "18 + 24 = 6(3 + 4)", t: true, e: "6 × 7 = 42." },
        { q: "15 + 35 = 5(3 + 7)", t: true, e: "5 × 10 = 50." },
        { q: "40 + 50 = 10(4 + 6)", t: false, e: "10(4 + 5)." },
        { q: "In GCF form, the numbers in the brackets have no common factor except 1.", t: true, e: "Property." },
        { q: "12 + 20 = 2(6 + 10) uses the GCF.", t: false, e: "GCF is 4: 4(3 + 5)." },
        { q: "28 + 42 = 14(2 + 3)", t: true, e: "14 × 5 = 70." },
        { q: "9 + 16 = 1(9 + 16)", t: true, e: "GCF = 1." },
        { q: "48 + 60 = 12(4 + 5)", t: true, e: "12 × 9 = 108." }
      ]},
      { name: "GCF review", questions: [
        M("GCF(36, 48) = ?", 12, [6, 24], "Common factors."),
        M("GCF(24, 40) = ?", 8, [4, 12], "Common factors."),
        M("GCF(45, 75) = ?", 15, [5, 25], "Common factors."),
        M("GCF(60, 84) = ?", 12, [6, 24], "Common factors."),
        M("GCF(26, 39) = ?", 13, [3, 26], "Common factors."),
        M("GCF(22, 33) = ?", 11, [3, 22], "Common factors."),
        M("GCF(63, 81) = ?", 9, [3, 27], "Common factors."),
        M("GCF(50, 70) = ?", 10, [5, 20], "Common factors."),
        M("GCF(16, 28) = ?", 4, [2, 8], "Common factors."),
        M("GCF(14, 35) = ?", 7, [5, 14], "Common factors.")
      ]},
      { name: "Real world 1", questions: [
        M("24 chocolate and 40 vanilla cookies go into the greatest number of identical boxes. Number of boxes?", 8, [4, 16], "GCF(24, 40)."),
        M("…How many chocolate cookies in each box?", 3, [5, 8], "24 ÷ 8."),
        M("…How many vanilla cookies in each box?", 5, [3, 8], "40 ÷ 8."),
        M("A class has 18 boys and 27 girls in the greatest number of equal mixed teams. How many teams?", 9, [3, 6], "GCF(18, 27)."),
        M("…How many girls in each team?", 3, [2, 9], "27 ÷ 9."),
        M("30 apples and 42 oranges are shared into the greatest number of equal baskets. Baskets?", 6, [3, 12], "GCF."),
        M("…How many fruits in each basket?", 12, [6, 72], "5 + 7."),
        M("A shop has 56 red and 70 blue pens to pack in the greatest number of equal packs. Packs?", 14, [7, 28], "GCF."),
        M("…Number of red pens in each pack?", 4, [5, 14], "56 ÷ 14."),
        { q: "The expression for 56 red + 70 blue pens in GCF form…", o: ["14(4 + 5)", "7(8 + 10)", "2(28 + 35)", "14(4 + 6)"], e: "GCF 14: 56 = 14 × 4, 70 = 14 × 5." }
      ]},
      { name: "Real world 2", questions: [
        M("Mona has 32 photos and 48 drawings to put in the greatest number of identical pages. Pages?", 16, [8, 4], "GCF."),
        M("…Items on each page?", 5, [2, 3], "2 + 3."),
        M("A gardener plants 45 roses and 60 tulips in the greatest number of identical rows. Rows?", 15, [5, 30], "GCF."),
        M("…Roses per row?", 3, [4, 15], "45 ÷ 15."),
        M("…Tulips per row?", 4, [3, 15], "60 ÷ 15."),
        M("20 pens + 35 pencils → the greatest number of equal kits. Kits?", 5, [10, 7], "GCF."),
        M("…Pencils per kit?", 7, [4, 5], "35 ÷ 5."),
        M("Two ropes of 48 m and 72 m are cut into equal pieces, as long as possible. Piece length?", 24, [12, 6], "GCF."),
        M("…Total number of pieces?", 5, [24, 2], "2 + 3."),
        { q: "To make the greatest number of identical groups we use the…", o: ["GCF", "LCM", "product", "difference"], e: "Strategy." }
      ]},
      { name: "True or false", questions: [
        { q: "The GCF of two numbers divides both of them.", t: true, e: "Definition." },
        { q: "The GCF can be larger than both numbers.", t: false, e: "≤ the smaller." },
        { q: "a(b + c) = ab + ac", t: true, e: "Distributive." },
        { q: "7(3 + 2) = 21 + 2", t: false, e: "21 + 14." },
        { q: "60 + 90 = 30(2 + 3)", t: true, e: "30 × 5 = 150." },
        { q: "GCF(17, 34) = 17", t: true, e: "34 = 2 × 17." },
        { q: "GCF(10, 21) = 1", t: true, e: "Co-prime." },
        { q: "36 + 54 = 9(4 + 6) uses the GCF.", t: false, e: "GCF is 18: 18(2 + 3)." },
        { q: "The numbers inside the brackets may still share a factor when we use the GCF.", t: false, e: "They don't." },
        { q: "8(2 + 9) = 16 + 72", t: true, e: "Distributive." }
      ]},
      { name: "Challenge", questions: [
        M("If 6(2 + □) = 30, □ = ?", 3, [5, 2], "30 ÷ 6 = 5 → 5 − 2."),
        M("If 7(□ + 4) = 63, □ = ?", 5, [9, 4], "63 ÷ 7 = 9 → 9 − 4."),
        M("If □(3 + 5) = 96, □ = ?", 12, [8, 16], "96 ÷ 8."),
        M("6(4 + 9) = ?", 78, [60, 39], "24 + 54."),
        M("Value of 15(2 + 7)?", 135, [105, 45], "30 + 105."),
        { q: "Which expression equals 45 + 30?", o: ["15(3 + 2)", "5(9 + 5)", "15(2 + 3) + 1", "3(15 + 10) + 1"], e: "15 × 5 = 75." },
        { q: "Which expression uses the GCF correctly for 32 + 56?", o: ["8(4 + 7)", "4(8 + 14)", "2(16 + 28)", "8(7 + 4) + 1"], e: "GCF 8." },
        { q: "Which one is written correctly in GCF form?", o: ["6(2 + 3)", "5(3 + 3)", "3(4 + 6)", "2(8 + 10)"], e: "In the others, the numbers in the brackets still share a factor." },
        M("A number expression: 9(5 + 2) − 9 × 5 = ?", 18, [45, 63], "9 × 2."),
        { q: "Best summary of the lesson…", o: ["Use the GCF and the distributive property to write a sum as GCF × (sum of quotients)", "Always multiply the numbers", "The GCF is the biggest number", "Brackets are not needed"], e: "Summary." }
      ]}
    ]
  });
})();
