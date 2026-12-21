(function () {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const L = (a, b) => M(`LCM of ${a} and ${b} = ?`, lcm(a, b), [a * b === lcm(a, b) ? lcm(a, b) + a : a * b, lcm(a, b) + Math.max(a, b)], `Multiples of ${Math.max(a, b)} until one is a multiple of ${Math.min(a, b)}.`);
  const fr = (n, d) => `${n}/${d}`;
  const ADD = (a, b, c, d) => {
    const L2 = lcm(b, d), n = a * L2 / b + c * L2 / d, g = gcd(n, L2);
    return { q: `${fr(a, b)} + ${fr(c, d)} = ?`, o: [fr(n / g, L2 / g), fr(a + c, b + d), fr(n / g + 1, L2 / g), fr(a + c, L2)], e: `Common denominator ${L2}: ${a * L2 / b}/${L2} + ${c * L2 / d}/${L2}.` };
  };
  const SUB = (a, b, c, d) => {
    const L2 = lcm(b, d), n = a * L2 / b - c * L2 / d, g = gcd(n, L2);
    return { q: `${fr(a, b)} − ${fr(c, d)} = ?`, o: [fr(n / g, L2 / g), fr(a - c, Math.abs(b - d) || 1), fr(n / g + 1, L2 / g), fr(a - c, L2)], e: `Common denominator ${L2}: ${a * L2 / b}/${L2} − ${c * L2 / d}/${L2}.` };
  };
  registerLesson({
    id: "p6-me-1-4",
    lang: "en",
    title: "Analyzing Least Common Multiples (LCM)",
    intro: "When will two buses meet again at the station? How do we add 1/4 + 1/6? The answer to both is the Least Common Multiple!",
    sections: [
      {
        icon: "🔁", h: "Multiples and the LCM",
        html: `<p><b>Multiples</b> of 4: 4, 8, 12, 16, 20, 24… • multiples of 6: 6, 12, 18, 24…</p>
        <p>Common multiples: 12, 24, 36… The <b>least</b> one is the <b>LCM</b>: LCM(4, 6) = <b>12</b>.</p>
        <p><b>Methods:</b> (1) list multiples; (2) prime factors with the greatest powers; (3) multiples of the bigger number until one is divisible by the smaller.</p>
        <div class="tip">💡 If one number divides the other, the LCM is the bigger number: LCM(5, 20) = 20. If they are co-prime, the LCM is their product: LCM(4, 9) = 36.</div>`
      },
      {
        icon: "🍕", h: "Using the LCM with fractions",
        html: `<p>To add or subtract fractions with different denominators, use the LCM of the denominators as a <b>common denominator</b>.</p>
        <p>1/4 + 1/6 → LCM(4, 6) = 12 → 3/12 + 2/12 = <b>5/12</b>.</p>
        <p>5/6 − 3/8 → LCM(6, 8) = 24 → 20/24 − 9/24 = <b>11/24</b>.</p>
        <div class="tip">⚠️ Never add the denominators: 1/4 + 1/6 ≠ 2/10.</div>`
      }
    ],
    terms: [
      { t: "multiple", d: "the result of multiplying a number by a whole number." },
      { t: "common multiple", d: "a multiple shared by two numbers." },
      { t: "LCM", d: "the least common multiple." },
      { t: "common denominator", d: "a shared denominator for adding/subtracting fractions." },
      { t: "co-prime", d: "two numbers whose GCF is 1." }
    ],
    levels: [
      { name: "Multiples", questions: [
        { q: "The first four multiples of 7…", o: ["7, 14, 21, 28", "1, 7, 14, 21", "7, 17, 27, 37", "1, 2, 3, 7"], e: "7 × 1…4." },
        { q: "Which is a multiple of 9?", o: ["63", "39", "92", "19"], e: "9 × 7." },
        { q: "Which is a common multiple of 4 and 6?", o: ["24", "16", "18", "10"], e: "Both divide 24." },
        M("The 10th multiple of 8…", 80, [18, 88], "8 × 10."),
        M("How many multiples of 6 are between 1 and 50?", 8, [9, 7], "6 … 48."),
        { q: "Every number is a multiple of itself.", t: true, e: "n × 1." },
        { q: "0 is the least common multiple of any two numbers.", t: false, e: "We use positive multiples." },
        { q: "Multiples of a number never end.", t: true, e: "Infinite." },
        { q: "Factors of 12 are also multiples of 12.", t: false, e: "Factors divide 12; multiples are 12, 24…" },
        M("The smallest common multiple of 2, 3 and 4…", 12, [24, 6], "LCM.")
      ]},
      { name: "LCM 1", questions: [L(4, 6), L(3, 5), L(6, 9), L(8, 12), L(10, 25), L(5, 20), L(4, 9), L(12, 16), L(7, 14), L(6, 10)] },
      { name: "LCM 2", questions: [L(9, 15), L(12, 30), L(14, 21), L(18, 24), L(15, 20), L(11, 4), L(16, 24), L(20, 50), L(8, 18), L(25, 30)] },
      { name: "Add fractions", questions: [ADD(1, 4, 1, 6), ADD(1, 3, 1, 4), ADD(2, 5, 1, 3), ADD(1, 6, 3, 8), ADD(3, 10, 1, 4), ADD(1, 2, 1, 5), ADD(2, 9, 1, 6), ADD(1, 8, 5, 12), ADD(3, 4, 1, 10), ADD(1, 5, 2, 7)] },
      { name: "Subtract fractions", questions: [SUB(5, 6, 3, 8), SUB(3, 4, 1, 6), SUB(2, 3, 1, 4), SUB(7, 10, 1, 4), SUB(5, 8, 1, 6), SUB(4, 5, 1, 3), SUB(9, 10, 2, 5), SUB(5, 12, 1, 8), SUB(11, 12, 3, 4), SUB(1, 2, 1, 7)] },
      { name: "Common denominator", questions: [
        M("Least common denominator of 1/4 and 1/6…", 12, [24, 10], "LCM(4, 6)."),
        M("Least common denominator of 2/3 and 3/5…", 15, [8, 30], "LCM(3, 5)."),
        M("Least common denominator of 1/8 and 5/12…", 24, [96, 48], "LCM(8, 12)."),
        M("Least common denominator of 3/10 and 1/4…", 20, [40, 14], "LCM(10, 4)."),
        M("1/4 = □/12, □ = ?", 3, [4, 1], "× 3."),
        M("5/6 = □/24, □ = ?", 20, [5, 18], "× 4."),
        M("3/8 = □/24, □ = ?", 9, [3, 8], "× 3."),
        M("2/9 = □/18, □ = ?", 4, [2, 9], "× 2."),
        { q: "1/4 + 1/6 = 2/10", t: false, e: "= 5/12." },
        { q: "To add fractions we add the denominators.", t: false, e: "Find a common denominator." }
      ]},
      { name: "Real world", questions: [
        M("Bus A comes every 12 minutes and bus B every 15 minutes. Both leave at 8:00. After how many minutes do they meet again?", 60, [27, 180], "LCM(12, 15)."),
        M("Two bells ring every 6 and 8 seconds. They ring together every … seconds.", 24, [48, 14], "LCM."),
        M("Plates come in packs of 6 and cups in packs of 8. Least number of plates to match cups exactly?", 24, [48, 14], "LCM."),
        M("A runner laps in 4 min, another in 6 min. They meet at the start after … min.", 12, [24, 10], "LCM."),
        M("Lights blink every 3 s and 7 s. Together every … s.", 21, [10, 42], "LCM."),
        { q: "Sara ate 1/4 of a pizza and Ali ate 1/3. Together they ate…", o: ["7/12", "2/7", "1/12", "5/12"], e: "3/12 + 4/12." },
        { q: "A tank is 5/6 full; 1/4 is used. What's left?", o: ["7/12", "4/2", "1/12", "11/12"], e: "10/12 − 3/12." },
        { q: "Mona walked 2/5 km then 1/2 km. Total?", o: ["9/10 km", "3/7 km", "1/10 km", "3/10 km"], e: "4/10 + 5/10." },
        { q: "Which question needs the LCM?", o: ["When will two events happen together again?", "How many identical groups?", "How to share equally?", "What is the largest tile size?"], e: "Strategy." },
        { q: "Which question needs the GCF?", o: ["What is the greatest number of identical bags?", "When do two buses meet again?", "What is the common denominator?", "When do bells ring together?"], e: "Strategy." }
      ]},
      { name: "Properties", questions: [
        { q: "If a divides b, then LCM(a, b) = …", o: ["b", "a", "a × b", "1"], e: "e.g. LCM(5, 20) = 20." },
        { q: "If a and b are co-prime, LCM(a, b) = …", o: ["a × b", "1", "a + b", "the smaller"], e: "e.g. LCM(4, 9) = 36." },
        { q: "GCF(a, b) × LCM(a, b) = …", o: ["a × b", "a + b", "a − b", "1"], e: "Property." },
        M("GCF(8, 12) = 4. LCM(8, 12) = ?", 24, [96, 48], "96 ÷ 4."),
        M("GCF(a, b) = 5 and LCM = 60, a = 15. b = ?", 20, [12, 5], "300 ÷ 15."),
        { q: "The LCM of two numbers is always ≥ the bigger number.", t: true, e: "Property." },
        { q: "The LCM can be smaller than both numbers.", t: false, e: "≥ both." },
        { q: "LCM(9, 12) = 36", t: true, e: "36." },
        { q: "LCM(6, 15) = 90", t: false, e: "30." },
        { q: "LCM(7, 21) = 21", t: true, e: "7 divides 21." }
      ]},
      { name: "LCM by prime factors", questions: [
        { q: "12 = 2² × 3 and 18 = 2 × 3². LCM = …", o: ["2² × 3²", "2 × 3", "2² × 3", "2³ × 3³"], e: "Greatest powers." },
        { q: "8 = 2³ and 20 = 2² × 5. LCM = …", o: ["2³ × 5", "2² × 5", "2⁵ × 5", "2 × 5"], e: "Greatest powers." },
        M("LCM(2² × 3, 2 × 5) = ?", 60, [30, 120], "2² × 3 × 5."),
        M("LCM(2³, 3²) = ?", 72, [6, 17], "8 × 9."),
        M("LCM(2 × 7, 2² × 3) = ?", 84, [42, 168], "2² × 3 × 7."),
        M("LCM(3 × 5, 5²) = ?", 75, [15, 375], "3 × 5²."),
        M("LCM(2 × 3 × 5, 2² × 3) = ?", 60, [30, 360], "2² × 3 × 5."),
        { q: "To find the LCM with prime factors, we take…", o: ["every prime with its greatest power", "only common primes", "smallest powers", "the sum"], e: "Rule." },
        { q: "LCM(2² × 5, 2 × 5²) = 2² × 5²", t: true, e: "= 100." },
        { q: "LCM(9, 6) = 2 × 3", t: false, e: "2 × 3² = 18." }
      ]},
      { name: "Challenge", questions: [
        M("LCM(4, 6, 10) = ?", 60, [240, 30], "2² × 3 × 5."),
        M("LCM(3, 4, 5) = ?", 60, [12, 20], "Product (co-prime)."),
        M("LCM(6, 8, 12) = ?", 24, [48, 576], "2³ × 3."),
        M("Smallest number divisible by 2, 3, 4, 5 and 6…", 60, [120, 30], "LCM."),
        M("Smallest number that leaves remainder 1 when divided by 2, 3 and 4…", 13, [12, 25], "LCM 12 + 1."),
        { q: "1/3 + 1/4 + 1/6 = ?", o: ["3/4", "3/13", "1/2", "5/6"], e: "4/12 + 3/12 + 2/12 = 9/12." },
        { q: "1 − 3/8 − 1/4 = ?", o: ["3/8", "5/8", "1/8", "1/4"], e: "8/8 − 3/8 − 2/8." },
        { q: "Odd one out: 12, 24, 36, 40 (multiples of 12)", o: ["40", "12", "24", "36"], e: "Not a multiple of 12." },
        { q: "Which pair does NOT have LCM = 30?", o: ["(6, 9)", "(5, 6)", "(10, 15)", "(3, 10)"], e: "LCM(6, 9) = 18; the others are 30." },
        { q: "Best summary of the lesson…", o: ["The LCM is the smallest common multiple; we use it for events that repeat together and as a common denominator for fractions", "The LCM is the greatest common factor", "We add denominators of fractions", "The LCM is smaller than both numbers"], e: "Summary." }
      ]}
    ]
  });
})();
