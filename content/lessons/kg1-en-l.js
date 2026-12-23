/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-en-7":"Page 28","kg1-en-8":"Page 79"};
  g.registerLesson = function (o) {
    if (o && PG[o.id]) {
      const s = o.sections || [];
      for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] && s[i].html) { if (s[i].html.indexOf('class="pg"') < 0) { s[i].html += '<p class="pg">📄 ' + PG[o.id] + '</p>'; } break; }
      }
    }
    return inner.apply(this, arguments);
  };
})();
/* KG1 – English Term 1 phonics: the book's thirteen letters and their own words.
   Book letters: A C D E H I K M N P R S T. L and U are term-2 phonics and are not taught here.
   Words per letter are the book's phonics words. */
(() => {
  let seed = 7127;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const pick = (arr, n, ...not) => shuf(arr.filter(x => !not.includes(x))).slice(0, n);
  const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  function opt4(correct, pool) {
    const out = [correct];
    for (const x of shuf(pool)) { if (out.length >= 4) break; if (!out.includes(x)) out.push(x); }
    let k = 0; while (out.length < 4) out.push("option " + (++k));
    return out;
  }
  function build(pools) {
    const seen = new Set();
    const clean = pools.map(p => [p[0], p[1].filter(q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); return true; })]);
    const levels = clean.slice(0, 10).map(p => ({ name: p[0], questions: p[1].slice(0, 10) }));
    const left = [];
    clean.forEach(p => p[1].slice(10).forEach(q => left.push(q)));
    levels.forEach(lv => { while (lv.questions.length < 10 && left.length) lv.questions.push(left.shift()); });
    levels.forEach((lv, i) => { if (i === 9) lv.name = "Big challenge"; });
    return levels;
  }
  function ensure(pools, fns, min) {
    const seen = new Set();
    pools.forEach(p => p[1].forEach(q => seen.add(q.q)));
    let total = seen.size;
    for (const fn of fns) {
      if (total >= min) break;
      for (const q of fn()) { if (seen.has(q.q)) continue; seen.add(q.q); total++; pools[pools.length - 1][1].push(q); }
    }
  }

  const BOOK = {
    A: [["apple", "🍎"], ["ant", "🐜"]],
    C: [["cow", "🐄"], ["cloud", "☁️"], ["cap", "🧢"]],
    D: [["dog", "🐶"], ["desk", "🪑"], ["dress", "👗"]],
    E: [["egg", "🥚"], ["eagle", "🦅"], ["elephant", "🐘"]],
    H: [["heart", "❤️"], ["honey", "🍯"], ["helicopter", "🚁"]],
    I: [["in", "📥"], ["insect", "🐞"], ["ink", "🖋️"]],
    K: [["kiwi", "🥝"], ["kick", "🦵"], ["kite", "🪁"]],
    M: [["mom", "👩"], ["man", "👨"], ["mud", "🟤"]],
    N: [["nest", "🪹"], ["night", "🌙"], ["numbers", "🔢"]],
    P: [["pen", "🖊️"], ["pants", "👖"], ["pan", "🍳"]],
    R: [["rabbit", "🐰"], ["robot", "🤖"], ["rice", "🍚"]],
    S: [["star", "⭐"], ["sun", "☀️"], ["school", "🏫"]],
    T: [["train", "🚆"], ["toys", "🧸"], ["turtle", "🐢"]]
  };

  function wordOf(w) { return w[0]; }
  function allWords(letters) {
    const out = [];
    letters.forEach(l => BOOK[l].forEach(w => out.push([w[0], w[1], l])));
    return out;
  }
  function place(word, letter) {
    const i = word.indexOf(letter.toLowerCase());
    if (i < 0) return null;
    return i === 0 ? "first" : (i === word.length - 1 ? "last" : "middle");
  }

  function makeLesson(id, letters, title, intro, terms) {
    const WORDS = allWords(letters);
    const ONLY = WORDS.map(w => w[0]);
    const P = [];
    const p1 = [];
    WORDS.forEach(w => p1.push(C(`What is this? ${w[1]}`, opt4(w[0], pick(ONLY, 3, w[0])), `This is ${w[0]}.`)));
    P.push(["New words", p1]);

    const p2 = [];
    WORDS.forEach(w => p2.push(C(`Which picture shows "${w[0]}"?`, opt4(`${w[1]} ${w[0]}`, pick(WORDS, 3, w).map(x => `${x[1]} ${x[0]}`)), `"${w[0]}" is ${w[1]}.`)));
    P.push(["Word and picture", p2]);

    const p3 = [];
    WORDS.forEach(w => p3.push(C(`What is the first letter of "${w[0]}"?`, opt4(w[2], pick(letters.filter(x => x !== w[2]), 3)), `"${w[0]}" starts with ${w[2]}.`)));
    P.push(["First letter", p3]);

    const p4 = [];
    WORDS.forEach(w => {
      const pl = place(w[0], w[2]);
      if (!pl) return;
      p4.push(C(`Where is the letter ${w[2].toLowerCase()} in "${w[0]}"?`, opt4(pl, ["first", "middle", "last"].filter(x => x !== pl)), `In "${w[0]}" the letter ${w[2].toLowerCase()} is ${pl}.`));
    });
    P.push(["Where is the letter?", p4]);

    const p5 = [];
    WORDS.forEach(w => p5.push(C(`Which word starts with ${w[2]}?`, opt4(w[0], pick(ONLY, 3, w[0])), `"${w[0]}" starts with ${w[2]}.`)));
    P.push(["Which word starts with it?", p5]);

    const p6 = [];
    WORDS.forEach(w => p6.push(T(`"${w[0]}" ${w[1]} starts with ${w[2]}.`, true, `Yes, ${w[2]}.`)));
    letters.forEach(l => p6.push(T(`"${BOOK[l][0][0]}" starts with ${l}.`, true, `Yes, ${l}.`)));
    P.push(["True or false?", p6]);

    const p7 = [];
    WORDS.forEach(w => p7.push(C(`How many letters are in "${w[0]}"?`, opt4(String(w[0].length), ["2", "3", "4", "5", "6", "7", "8", "9"].filter(n => n !== String(w[0].length))), `"${w[0]}" has ${w[0].length} letters.`)));
    P.push(["Count the letters", p7]);

    const p8 = [];
    letters.forEach(l => {
      const ws = BOOK[l];
      p8.push(C(`Which word starts with ${l}?`, opt4(ws[0][0], pick(ONLY.filter(w => w[0] !== l), 3)), `"${ws[0][0]}" starts with ${l}.`));
      p8.push(C(`Which picture is "${ws[1][0]}"?`, opt4(`${ws[1][1]} ${ws[1][0]}`, pick(WORDS, 3, WORDS.find(x => x[0] === ws[1][0])).map(x => `${x[1]} ${x[0]}`)), `"${ws[1][0]}" is ${ws[1][1]}.`));
    });
    P.push(["Letters and pictures", p8]);

    const p9 = [];
    WORDS.forEach(w => p9.push(C(`Say the word: "${w[0]}". Which letter does it begin with?`, opt4(w[2], pick(letters.filter(x => x !== w[2]), 3)), `It begins with ${w[2]}.`)));
    P.push(["Beginning sound", p9]);

    P.push(["Big challenge", []]);
    ensure(P, [
      () => WORDS.map(w => T(`"${w[0]}" is a word from this lesson.`, true, `Yes, "${w[0]}".`)),
      () => WORDS.map(w => C(`Which word do we read here: "${w[0]}"?`, opt4(w[0], pick(ONLY, 3, w[0])), `It is "${w[0]}".`))
    ], 140);

    registerLesson({
      id, lang: "en", title, intro,
      sections: [
        { icon: "🔤", h: "Letters", html: `<p>${letters.join(" · ")}</p>` },
        { icon: "🖼️", h: "Words", html: `<p>${WORDS.map(w => `${w[1]} ${w[0]}`).join(" · ")}</p>` },
        { icon: "📍", h: "Where is the letter?", html: "<p>In <b>mom</b> the m is first and last; in <b>sun</b> the s is first; in <b>desk</b> the d is first.</p>" }
      ],
      terms,
      levels: build(P)
    });
  }

  makeLesson("kg1-en-7", ["A", "C", "D", "E", "H", "I", "K"], "Letters A, C, D, E, H, I, K",
    "The book's first phonics letters, with the book's own words: apple, ant, cow, cloud, cap, dog, desk, dress, egg, eagle, elephant, heart, honey, helicopter, in, insect, ink, kiwi, kick, kite. 🔤",
    [{ t: "apple", d: "🍎" }, { t: "honey", d: "🍯" }, { t: "ink", d: "🖋️" }]);

  makeLesson("kg1-en-8", ["M", "N", "P", "R", "S", "T"], "Letters M, N, P, R, S, T",
    "The book's next phonics letters, with the book's own words: mom, man, mud, nest, night, numbers, pen, pants, pan, rabbit, robot, rice, star, sun, school, train, toys, turtle. 🔤",
    [{ t: "numbers", d: "🔢" }, { t: "pan", d: "🍳" }, { t: "rice", d: "🍚" }]);
})();
