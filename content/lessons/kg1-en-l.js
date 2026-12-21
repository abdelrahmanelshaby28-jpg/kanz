/* KG1 – English letters (built from the KG2 letters generator) */
(() => {
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const AB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const W = {
    A: [["apple", "🍎"], ["ant", "🐜"], ["airplane", "✈️"], ["alligator", "🐊"]],
    B: [["ball", "⚽"], ["banana", "🍌"], ["bear", "🐻"], ["bee", "🐝"]],
    C: [["cap", "🧢"], ["cloud", "☁️"], ["cat", "🐱"], ["car", "🚗"], ["cake", "🎂"], ["cow", "🐄"]],
    D: [["desk", "🪑"], ["dress", "👗"], ["dog", "🐶"], ["duck", "🦆"], ["door", "🚪"], ["drum", "🥁"]],
    E: [["egg", "🥚"], ["elephant", "🐘"], ["eye", "👁️"], ["envelope", "✉️"]],
    F: [["fish", "🐟"], ["frog", "🐸"], ["flower", "🌸"], ["fork", "🍴"]],
    G: [["goat", "🐐"], ["grapes", "🍇"], ["gift", "🎁"], ["girl", "👧"]],
    H: [["hat", "🎩"], ["horse", "🐎"], ["house", "🏠"], ["heart", "❤️"]],
    I: [["ice cream", "🍦"], ["ice", "🧊"], ["island", "🏝️"], ["insect", "🐞"]],
    J: [["juice", "🧃"], ["jeans", "👖"], ["jacket", "🧥"], ["joystick", "🕹️"]],
    K: [["kiwi", "🥝"], ["kick", "🦵"], ["kite", "🪁"], ["key", "🔑"], ["king", "🤴"], ["koala", "🐨"], ["kangaroo", "🦘"]],
    L: [["lion", "🦁"], ["lemon", "🍋"], ["leaf", "🍃"], ["lollipop", "🍭"]],
    M: [["mom", "👩"], ["man", "👨"], ["mud", "🟤"], ["monkey", "🐒"], ["moon", "🌙"], ["milk", "🥛"], ["mouse", "🐭"]],
    N: [["nest", "🪹"], ["nose", "👃"], ["nut", "🥜"], ["notebook", "📓"], ["night", "🌃"]],
    O: [["orange", "🍊"], ["owl", "🦉"], ["octopus", "🐙"], ["ox", "🐂"]],
    P: [["pants", "👖"], ["pen", "🖊️"], ["pig", "🐷"], ["pizza", "🍕"], ["pear", "🍐"]],
    Q: [["queen", "👸"], ["question", "❓"], ["quiet", "🤫"]],
    R: [["rabbit", "🐰"], ["rose", "🌹"], ["rain", "🌧️"], ["robot", "🤖"]],
    S: [["school", "🏫"], ["sun", "☀️"], ["snake", "🐍"], ["star", "⭐"], ["sock", "🧦"]],
    T: [["toys", "🧸"], ["turtle", "🐢"], ["tree", "🌳"], ["tiger", "🐯"], ["train", "🚆"], ["tomato", "🍅"]],
    U: [["umbrella", "☂️"], ["unicorn", "🦄"], ["up", "⬆️"]],
    V: [["van", "🚐"], ["violin", "🎻"], ["volcano", "🌋"], ["vase", "🏺"]],
    W: [["watch", "⌚"], ["whale", "🐋"], ["watermelon", "🍉"], ["wolf", "🐺"]],
    X: [["fox", "🦊", "end"], ["box", "📦", "end"], ["six", "6️⃣", "end"]],
    Y: [["yellow", "💛"], ["yacht", "🛥️"], ["yo-yo", "🪀"]],
    Z: [["zebra", "🦓"], ["zero", "0️⃣"], ["zip", "🤐"]]
  };
  const SIM = { B: "DPR", D: "BPO", P: "BQR", Q: "OPG", M: "NW", N: "MH", W: "MV", V: "WY", E: "FL", F: "EP", C: "GO", G: "CQ", O: "QC", I: "LJ", J: "IL", U: "VW", K: "HX", X: "KY", H: "NK", R: "PB", S: "Z", Z: "S", T: "LF", L: "IT", A: "H", Y: "V" };
  const lowSim = { b: "dpq", d: "bpq", p: "qbd", q: "pgd", m: "nw", n: "mh", u: "nv", i: "lj", l: "it", g: "qy", a: "oe", e: "ca", c: "eo", o: "ca", h: "nk", f: "tl", t: "fl", j: "ig", k: "hx", r: "nv", s: "zc", v: "wy", w: "vm", x: "kz", y: "vg", z: "sx" };
  function lettersBut(x, pref) {
    const out = [];
    const add = c => { if (c && c !== x && !out.includes(c) && out.length < 3) out.push(c); };
    shuf((SIM[x] || "").split("")).forEach(add); shuf(pref || []).forEach(add); shuf(AB).forEach(add);
    return out;
  }
  const wd = w => w[1] + " " + w[0];
  const wordsNot = x => AB.filter(l => l !== x).flatMap(l => W[l]).filter(w => !w[2]);

  const POOLS = [
    ["Big and small letters", (x, ls) => {
      const lo = x.toLowerCase();
      const lows = [...shuf((lowSim[lo] || "").split("")), ...shuf(AB.map(a => a.toLowerCase()))].filter((c, i, a) => c !== lo && a.indexOf(c) === i).slice(0, 3);
      return [
        C(`Which is the small letter of ${x}?`, [lo, ...lows], `${x} ${lo}`),
        C(`Which is the capital letter of ${lo}?`, [x, ...lettersBut(x, ls)], `${lo} ${x}`),
        C(`Find the letter ${x}:`, [x, ...lettersBut(x, ls)], `This is the letter ${x}.`),
        T(`${x} and ${lo} are the same letter.`, true, `${x} ${lo}`),
        T(`${x} and ${lows[0]} are the same letter.`, false, `The small letter of ${x} is ${lo}.`)
      ];
    }],
    ["First sound", (x, ls) => W[x].map(w => w[2]
      ? C(`Which letter is at the end of "${w[0]}" ${w[1]}?`, [x.toLowerCase(), ...lettersBut(x, ls).map(c => c.toLowerCase())], `${w[0]} ends with ${x.toLowerCase()}.`)
      : C(`What is the first letter of "${w[0]}" ${w[1]}?`, [x, ...lettersBut(x, ls)], `${w[0]} starts with ${x}.`))],
    ["Where is the letter?", (x, ls) => W[x].filter(w => w[0].includes(x.toLowerCase())).map(w => {
      const lo = x.toLowerCase(), i = w[0].indexOf(lo), pos = i === 0 ? "first" : (i === w[0].length - 1 ? "last" : "middle");
      return C(`Where is the letter ${lo} in "${w[0]}" ${w[1]}?`, [pos, ...["first", "middle", "last", "not in the word"].filter(o => o !== pos)], `In "${w[0]}" the letter ${lo} is ${pos}.`);
    })],
    ["Find the picture", (x, ls) => {
      const st = [`Which one starts with ${x}?`, `Find a word that begins with ${x}:`, `Which picture begins with the letter ${x}?`, `Choose the word that starts with ${x.toLowerCase()}:`];
      return W[x].filter(w => !w[2]).map((w, i) => C(st[i], [wd(w), ...shuf(wordsNot(x)).slice(0, 3).map(wd)], `${w[0]} starts with ${x}.`))
        .concat(W[x].some(w => w[2]) ? [C(`Which word ends with x?`, [wd(W[x][0]), ...shuf(wordsNot(x)).slice(0, 3).map(wd)], "fox ends with x."), C(`Which picture has the letter x?`, [wd(W[x][1]), ...shuf(wordsNot(x)).slice(0, 3).map(wd)], "b-o-x"), C(`Which number has the letter x?`, [wd(W[x][2]), "7️⃣ seven", "1️⃣ one", "2️⃣ two"], "s-i-x")] : []);
    }],
    ["Missing letter", (x, ls) => W[x].map(w => {
      const lo = x.toLowerCase(), opts = [lo, ...lettersBut(x, ls).map(c => c.toLowerCase())];
      return w[2] ? C(`Complete: ${w[0].slice(0, -1)}_ ${w[1]}`, opts, w[0]) : C(`Complete: _${w[0].slice(1)} ${w[1]}`, opts, w[0]);
    })],
    ["ABC order", (x) => {
      const i = AB.indexOf(x), out = [];
      if (i < 25) out.push(C(`Which letter comes after ${x}?`, [AB[i + 1], ...shuf(AB.filter(l => l !== AB[i + 1] && l !== x)).slice(0, 3)], AB.slice(Math.max(0, i - 1), i + 2).join(" ")));
      if (i > 0) out.push(C(`Which letter comes before ${x}?`, [AB[i - 1], ...shuf(AB.filter(l => l !== AB[i - 1] && l !== x)).slice(0, 3)], AB.slice(i - 1, i + 2).join(" ")));
      if (i > 0 && i < 25) out.push(C(`What is missing? ${AB[i - 1]} _ ${AB[i + 1]}`, [x, ...lettersBut(x).filter(l => l !== AB[i - 1] && l !== AB[i + 1])].slice(0, 4).concat(shuf(AB.filter(l => ![x, AB[i - 1], AB[i + 1]].includes(l)))).filter((c, k, a) => a.indexOf(c) === k).slice(0, 4), `${AB[i - 1]} ${x} ${AB[i + 1]}`));
      return out;
    }],
    ["True or false?", (x, ls) => W[x].filter(w => !w[2]).flatMap(w => {
      const y = lettersBut(x, ls)[0];
      return [T(`"${w[0]}" ${w[1]} starts with ${x}.`, true, "True."), T(`"${w[0]}" ${w[1]} starts with ${y}.`, false, `False: it starts with ${x}.`)];
    })],
    ["Which is different?", (x) => {
      const own = W[x].filter(w => !w[2]);
      if (own.length < 3) return [];
      const odd = shuf(wordsNot(x))[0];
      return [C(`Which word does NOT start with ${x}?`, [wd(odd), ...shuf(own).slice(0, 3).map(wd)], `"${odd[0]}" does not start with ${x}.`),
              C(`Three pictures start with ${x}. Which one does not?`, [wd(odd), ...shuf(own).slice(0, 3).map(wd)], `"${odd[0]}" does not start with ${x}.`)];
    }]
  ];

  function build(pools, names) {
    const seen = new Set();
    const lists = pools.map(p => p.filter(q => !seen.has(q.q) && seen.add(q.q)));
    return names.map((name, i) => {
      const qs = [];
      const take = j => { while (lists[j] && lists[j].length && qs.length < 10) qs.push(lists[j].shift()); };
      take(Math.min(i, lists.length - 1));
      for (let j = i + 1; j < lists.length && qs.length < 10; j++) take(j);
      for (let j = 0; j < lists.length && qs.length < 10; j++) take(j);
      return { name, questions: qs };
    });
  }

  function letterLesson(id, title, ls) {
    seed = 23 + ls.join("").charCodeAt(1) * 7;
    const pools = POOLS.map(([, g]) => shuf(ls.flatMap(x => g(x, ls))));
    // split the two biggest pools so we have 10 levels
    const names = ["Big and small letters", "First sound", "Find the picture", "Missing letter", "ABC order", "True or false?", "Which is different?", "Mixed practice", "Super reader", "Big challenge"];
    registerLesson({
      id, title, lang: "en",
      intro: `Let's learn the letters ${ls.join(", ")}! We will see the capital and small letter, hear the first sound, and learn new words. 🔤`,
      sections: [
        { icon: "🔤", h: "Our letters", html: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:.6em">${ls.map(x => `<div style="text-align:center;border:2px dashed #c9b6ff;border-radius:14px;padding:.5em"><div style="font-size:2.2em;font-weight:800">${x} ${x.toLowerCase()}</div><div style="font-size:1.05em">${W[x].map(w => w[1] + " " + w[0]).join("<br>")}</div></div>`).join("")}</div>` },
        { icon: "💡", h: "Tip", html: "<p>Say the word slowly: <b>c</b>…<b>a</b>…<b>t</b>. The first sound you hear is the first letter!</p>" + (ls.includes("X") ? "<p>Few words start with X, so we listen for x at the <b>end</b>: fox, box, six.</p>" : "") }
      ],
      terms: ls.map(x => ({ t: `${x} ${x.toLowerCase()}`, d: W[x].map(w => w[0]).join(", ") })),
      levels: build([...pools, []], names)
    });
  }
  letterLesson("kg1-en-7", "Letters A, C, D, E, H, I, K", ["A", "C", "D", "E", "H", "I", "K"]);
  letterLesson("kg1-en-8", "Letters L, M, N, P, R, S, T, U", ["L", "M", "N", "P", "R", "S", "T", "U"]);
})();