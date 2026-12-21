(function () {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const pf = n => { const f = []; for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; } return f; };
  const pfStr = n => { const f = pf(n), c = {}; f.forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(p => c[p] > 1 ? `${p}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[c[p]]}` : p).join(" × "); };
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "Calculation." });
  const PF = (n, wrong) => ({ q: `The prime factorization of ${n} is…`, o: [pfStr(n)].concat(wrong), e: `${n} = ${pf(n).join(" × ")}.` });
  const G = (a, b) => M(`GCF of ${a} and ${b} = ?`, gcd(a, b), [gcd(a, b) * 2, Math.min(a, b)], `Common prime factors of ${a} and ${b}.`);
  const L = (a, b) => M(`LCM of ${a} and ${b} = ?`, lcm(a, b), [a * b === lcm(a, b) ? lcm(a, b) + a : a * b, gcd(a, b) === 1 ? a + b : lcm(a, b) + Math.max(a, b)], `Smallest common multiple of ${a} and ${b}.`);
  registerLesson({
    id: "p6-me-1-2",
    lang: "en",
    title: "Factorizing a Number to Its Prime Factors",
    intro: "Every whole number greater than 1 is either prime or can be built by multiplying primes — like LEGO bricks! Let's break numbers into prime factors and use them to find the GCF and the LCM.",
    sections: [
      {
        icon: "🧱", h: "Prime and composite numbers",
        html: `<ul>
          <li>A <b>prime number</b> has exactly two factors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29…</li>
          <li>A <b>composite number</b> has more than two factors. Examples: 4, 6, 8, 9, 10, 12…</li>
          <li><b>1</b> is neither prime nor composite. <b>2</b> is the only even prime.</li>
        </ul>`
      },
      {
        icon: "🌳", h: "Prime factorization",
        html: `<p>Divide by the smallest prime again and again until you reach 1 (ladder method), or use a factor tree.</p>
        <p><b>Example:</b> 60 → 60 ÷ 2 = 30 → 30 ÷ 2 = 15 → 15 ÷ 3 = 5 → 5 ÷ 5 = 1. So <b>60 = 2 × 2 × 3 × 5 = 2² × 3 × 5</b>.</p>` + chainSVG([{ t: "60", s: "÷ 2" }, { t: "30", s: "÷ 2" }, { t: "15", s: "÷ 3" }, { t: "5", s: "÷ 5" }, { t: "1" }], true, "ladder") + `
        <div class="tip">💡 Exponents: 2 × 2 × 2 = 2³ (2 to the power 3).</div>`
      },
      {
        icon: "🤝", h: "GCF and LCM using prime factors",
        html: `<p>24 = 2³ × 3 and 36 = 2² × 3²</p>
        <ul>
          <li><b>GCF</b> (greatest common factor) = common primes with the <b>smallest</b> powers: 2² × 3 = <b>12</b>.</li>
          <li><b>LCM</b> (least common multiple) = all primes with the <b>greatest</b> powers: 2³ × 3² = <b>72</b>.</li>
        </ul>
        <div class="tip">⭐ GCF × LCM = the product of the two numbers: 12 × 72 = 24 × 36 = 864.</div>`
      }
    ],
    terms: [
      { t: "prime number", d: "has exactly two factors: 1 and itself." },
      { t: "composite number", d: "has more than two factors." },
      { t: "prime factorization", d: "writing a number as a product of primes." },
      { t: "GCF", d: "greatest common factor." },
      { t: "LCM", d: "least common multiple." },
      { t: "exponent", d: "how many times a factor is multiplied: 2³ = 2 × 2 × 2." }
    ],
    levels: [
      { name: "Prime or composite?", questions: [
        { q: "Which number is prime?", o: ["17", "15", "21", "27"], e: "Factors 1, 17." },
        { q: "Which number is composite?", o: ["21", "13", "19", "23"], e: "3 × 7." },
        { q: "The only even prime number…", o: ["2", "4", "0", "6"], e: "Fact." },
        { q: "The number 1 is…", o: ["neither prime nor composite", "prime", "composite", "even prime"], e: "Fact." },
        { q: "How many factors does a prime number have?", o: ["2", "1", "3", "4"], e: "Definition." },
        { q: "Which is NOT prime?", o: ["51", "53", "59", "61"], e: "51 = 3 × 17." },
        M("How many primes are there between 1 and 20?", 8, [7, 9], "2, 3, 5, 7, 11, 13, 17, 19."),
        M("The smallest prime greater than 30…", 31, [33, 37], "31."),
        { q: "9 is a prime number.", t: false, e: "3 × 3." },
        { q: "29 is a prime number.", t: true, e: "Only 1 and 29." }
      ]},
      { name: "Factorization 1", questions: [PF(12, ["2 × 6", "3 × 4", "2³ × 3"]), PF(18, ["2 × 9", "3 × 6", "2² × 3"]), PF(20, ["4 × 5", "2 × 10", "2 × 5²"]), PF(30, ["5 × 6", "3 × 10", "2² × 3 × 5"]), PF(36, ["6 × 6", "4 × 9", "2³ × 3"]), PF(45, ["5 × 9", "3 × 15", "3 × 5²"]), PF(48, ["6 × 8", "2³ × 3²", "4 × 12"]), PF(50, ["5 × 10", "2² × 5", "25 × 2"]), PF(60, ["6 × 10", "2 × 3 × 10", "2³ × 3 × 5"]), PF(72, ["8 × 9", "2² × 3³", "6 × 12"])] },
      { name: "Factorization 2", questions: [PF(84, ["7 × 12", "2 × 6 × 7", "2³ × 3 × 7"]), PF(90, ["9 × 10", "2 × 3 × 15", "2² × 3 × 5"]), PF(100, ["10 × 10", "2 × 5 × 10", "2³ × 5"]), PF(120, ["10 × 12", "2² × 3 × 10", "2² × 3 × 5"]), PF(126, ["2 × 63", "2 × 3 × 21", "2² × 3² × 7"]), PF(150, ["10 × 15", "2 × 3 × 25", "2² × 3 × 5"]), PF(196, ["14 × 14", "2 × 7²", "2² × 49"]), PF(200, ["2 × 100", "2² × 5²", "2³ × 25"]), PF(225, ["15 × 15", "3 × 5³", "9 × 25"]), PF(98, ["2 × 49", "7² × 3", "2² × 7"])] },
      { name: "Exponents", questions: [
        M("2³ = ?", 8, [6, 9], "2 × 2 × 2."),
        M("3² = ?", 9, [6, 8], "3 × 3."),
        M("5² = ?", 25, [10, 52], "5 × 5."),
        M("2⁴ = ?", 16, [8, 24], "2 × 2 × 2 × 2."),
        M("2² × 3 = ?", 12, [7, 18], "4 × 3."),
        M("2 × 3² = ?", 18, [12, 36], "2 × 9."),
        M("2² × 5² = ?", 100, [50, 40], "4 × 25."),
        M("2³ × 3 = ?", 24, [18, 12], "8 × 3."),
        { q: "7 × 7 × 7 written with an exponent…", o: ["7³", "3⁷", "7 × 3", "21"], e: "Exponent." },
        { q: "In 5⁴, the number 4 is called the…", o: ["exponent (power)", "base", "factor", "quotient"], e: "Vocabulary." }
      ]},
      { name: "GCF", questions: [G(12, 18), G(24, 36), G(20, 30), G(16, 40), G(45, 60), G(28, 42), G(15, 25), G(54, 72), G(8, 9), G(100, 75)] },
      { name: "LCM", questions: [L(4, 6), L(6, 8), L(10, 15), L(12, 18), L(9, 12), L(5, 7), L(8, 12), L(20, 30), L(3, 11), L(14, 21)] },
      { name: "Using prime factors", questions: [
        { q: "24 = 2³ × 3 and 36 = 2² × 3². The GCF is…", o: ["2² × 3", "2³ × 3²", "2 × 3", "2³ × 3"], e: "Smallest powers." },
        { q: "24 = 2³ × 3 and 36 = 2² × 3². The LCM is…", o: ["2³ × 3²", "2² × 3", "2 × 3", "2² × 3²"], e: "Greatest powers." },
        { q: "To find the GCF, take the common primes with the…", o: ["smallest powers", "greatest powers", "sum of powers", "no powers"], e: "Rule." },
        { q: "To find the LCM, take all primes with the…", o: ["greatest powers", "smallest powers", "difference of powers", "no powers"], e: "Rule." },
        M("GCF × LCM of 24 and 36 = ?", 864, [432, 60], "Product of the numbers: 24 × 36."),
        M("If GCF(a, b) = 6 and a × b = 216, then LCM = ?", 36, [18, 72], "216 ÷ 6."),
        M("If LCM(a, b) = 60 and a × b = 240, then GCF = ?", 4, [6, 2], "240 ÷ 60."),
        { q: "Two numbers whose GCF is 1 are called…", o: ["relatively prime (co-prime)", "composite", "equal", "even"], e: "Vocabulary." },
        { q: "8 and 15 are relatively prime.", t: true, e: "GCF = 1." },
        { q: "The LCM of two co-prime numbers equals their product.", t: true, e: "e.g. 5 and 7 → 35." }
      ]},
      { name: "Real world", questions: [
        M("Ali has 24 red and 36 blue marbles. He makes identical bags with no marbles left. Greatest number of bags?", 12, [6, 24], "GCF(24, 36)."),
        M("Bus A comes every 6 minutes, bus B every 8 minutes. Both leave now. After how many minutes together again?", 24, [48, 14], "LCM(6, 8)."),
        M("Hot dogs come in packs of 10, buns in packs of 8. Least number of each to match?", 40, [80, 18], "LCM(10, 8)."),
        M("A teacher has 30 pencils and 45 erasers to share equally among the most students. How many students?", 15, [5, 30], "GCF(30, 45)."),
        M("Two lights flash every 4 and 10 seconds. They flash together every … seconds.", 20, [40, 14], "LCM(4, 10)."),
        M("Cut ribbons of 18 cm and 24 cm into equal longest pieces with no waste. Piece length?", 6, [3, 12], "GCF(18, 24)."),
        M("Using the ribbons of 18 cm and 24 cm (pieces of 6 cm), how many pieces in total?", 7, [6, 42], "3 + 4."),
        M("Square tiles to cover a 12 × 20 floor exactly, largest tile side?", 4, [2, 8], "GCF(12, 20)."),
        M("Runners lap a track in 3 and 5 minutes. They meet at the start after … minutes.", 15, [8, 30], "LCM(3, 5)."),
        { q: "To share things into equal groups (largest), we use the…", o: ["GCF", "LCM", "sum", "difference"], e: "Strategy." }
      ]},
      { name: "Factors and primes", questions: [
        M("How many factors does 12 have?", 6, [4, 5], "1, 2, 3, 4, 6, 12."),
        M("How many factors does 36 have?", 9, [8, 6], "1, 2, 3, 4, 6, 9, 12, 18, 36."),
        M("How many prime factors (different) does 60 have?", 3, [4, 2], "2, 3, 5."),
        M("The smallest prime factor of 91…", 7, [13, 3], "91 = 7 × 13."),
        M("The product of the prime factors of 30…", 30, [10, 15], "2 × 3 × 5."),
        { q: "Which is the prime factorization of 64?", o: ["2⁶", "8²", "4³", "2 × 32"], e: "2 × 2 × 2 × 2 × 2 × 2." },
        { q: "Which is a factor tree result for 40?", o: ["2³ × 5", "4 × 10", "2 × 20", "2² × 5²"], e: "40 = 8 × 5." },
        { q: "2 × 2 × 3 × 3 × 5 = …", o: ["180", "90", "60", "120"], e: "4 × 9 × 5." },
        { q: "The prime factorization of a prime number is…", o: ["the number itself", "1", "2", "it has none"], e: "e.g. 13 = 13." },
        { q: "A number can have two different prime factorizations.", t: false, e: "It is unique." }
      ]},
      { name: "Challenge", questions: [
        M("Smallest number with prime factorization containing 2, 3 and 7…", 42, [21, 84], "2 × 3 × 7."),
        M("A number = 2² × 3 × 5. The number is…", 60, [30, 120], "4 × 3 × 5."),
        M("How many different prime factors does 210 have?", 4, [3, 5], "2, 3, 5, 7."),
        M("The greatest prime factor of 91…", 13, [7, 91], "91 = 7 × 13."),
        M("The greatest prime factor of 102…", 17, [51, 3], "102 = 2 × 3 × 17."),
        { q: "Which pair has GCF = 1?", o: ["9 and 16", "6 and 9", "8 and 12", "10 and 15"], e: "No common prime." },
        { q: "Odd one out: 2, 3, 5, 9", o: ["9", "2", "3", "5"], e: "Not prime." },
        { q: "Odd one out: 4, 6, 8, 11", o: ["11", "4", "6", "8"], e: "Prime." },
        { q: "The GCF of two numbers is always … the smaller number.", o: ["less than or equal to", "greater than", "double", "equal to the sum of"], e: "Property." },
        { q: "Best summary of the lesson…", o: ["Write numbers as products of primes; GCF uses smallest common powers, LCM uses greatest powers", "1 is prime", "GCF is always bigger than LCM", "All odd numbers are prime"], e: "Summary." }
      ]}
    ]
  });
})();
