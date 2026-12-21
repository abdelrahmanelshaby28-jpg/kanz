/* KG2 – English: letters A–Z, colors, animals (one file, several lessons) */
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
    C: [["cat", "🐱"], ["car", "🚗"], ["cake", "🎂"], ["cow", "🐄"]],
    D: [["dog", "🐶"], ["duck", "🦆"], ["door", "🚪"], ["drum", "🥁"]],
    E: [["egg", "🥚"], ["elephant", "🐘"], ["eye", "👁️"], ["envelope", "✉️"]],
    F: [["fish", "🐟"], ["frog", "🐸"], ["flower", "🌸"], ["fork", "🍴"]],
    G: [["goat", "🐐"], ["grapes", "🍇"], ["gift", "🎁"], ["girl", "👧"]],
    H: [["hat", "🎩"], ["horse", "🐎"], ["house", "🏠"], ["heart", "❤️"]],
    I: [["ice cream", "🍦"], ["ice", "🧊"], ["island", "🏝️"], ["insect", "🐞"]],
    J: [["juice", "🧃"], ["jeans", "👖"], ["jacket", "🧥"], ["joystick", "🕹️"]],
    K: [["key", "🔑"], ["king", "🤴"], ["koala", "🐨"], ["kangaroo", "🦘"]],
    L: [["lion", "🦁"], ["lemon", "🍋"], ["leaf", "🍃"], ["lollipop", "🍭"]],
    M: [["monkey", "🐒"], ["moon", "🌙"], ["milk", "🥛"], ["mouse", "🐭"]],
    N: [["nose", "👃"], ["nut", "🥜"], ["notebook", "📓"], ["night", "🌃"]],
    O: [["orange", "🍊"], ["owl", "🦉"], ["octopus", "🐙"], ["ox", "🐂"]],
    P: [["pen", "🖊️"], ["pig", "🐷"], ["pizza", "🍕"], ["pear", "🍐"]],
    Q: [["queen", "👸"], ["question", "❓"], ["quiet", "🤫"]],
    R: [["rabbit", "🐰"], ["rose", "🌹"], ["rain", "🌧️"], ["robot", "🤖"]],
    S: [["sun", "☀️"], ["snake", "🐍"], ["star", "⭐"], ["sock", "🧦"]],
    T: [["tree", "🌳"], ["tiger", "🐯"], ["train", "🚆"], ["tomato", "🍅"]],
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
        C(`Find the letter ${x}:`, [x, ...lettersBut(x, ls)], `This is ${x} ${lo}.`),
        T(`${x} and ${lo} are the same letter.`, true, `${x} ${lo}`),
        T(`${x} and ${lows[0]} are the same letter.`, false, `The small letter of ${x} is ${lo}.`)
      ];
    }],
    ["First sound", (x, ls) => W[x].map(w => w[2]
      ? C(`Which letter is at the end of "${w[0]}" ${w[1]}?`, [x.toLowerCase(), ...lettersBut(x, ls).map(c => c.toLowerCase())], `${w[0]} ends with ${x.toLowerCase()}.`)
      : C(`What is the first letter of "${w[0]}" ${w[1]}?`, [x, ...lettersBut(x, ls)], `${w[0]} starts with ${x}.`))],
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
      return [C(`Which word does NOT start with ${x}?`, [wd(shuf(wordsNot(x))[0]), ...shuf(own).slice(0, 3).map(wd)], `The other words start with ${x}.`),
              C(`Three pictures start with ${x}. Which one does not?`, [wd(shuf(wordsNot(x))[0]), ...shuf(own).slice(0, 3).map(wd)], `The different picture does not start with ${x}.`)];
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
    seed = 17 + ls[0].charCodeAt(0);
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
  letterLesson("kg2-en-1", "Letters A to F", ["A", "B", "C", "D", "E", "F"]);
  letterLesson("kg2-en-2", "Letters G to L", ["G", "H", "I", "J", "K", "L"]);
  letterLesson("kg2-en-3", "Letters M to R", ["M", "N", "O", "P", "Q", "R"]);
  letterLesson("kg2-en-4", "Letters S to Z", ["S", "T", "U", "V", "W", "X", "Y", "Z"]);

  // ===== Colors =====
  (() => {
    seed = 333;
    const COL = { red: "#e53935", blue: "#1e88e5", yellow: "#fdd835", green: "#43a047", orange: "#fb8c00", purple: "#8e24aa", pink: "#f48fb1", brown: "#795548", black: "#212121", white: "#ffffff" };
    const K = Object.keys(COL);
    const sw = (c, sh) => `<svg width="40" height="40" viewBox="0 0 40 40" style="vertical-align:middle">${sh ? `<rect x="3" y="3" width="34" height="34" rx="6"` : `<circle cx="20" cy="20" r="17"`} fill="${COL[c]}" stroke="#999" stroke-width="1.5"/></svg>`;
    const OBJ = [["🍎", "an apple", "red"], ["🍓", "a strawberry", "red"], ["🍅", "a tomato", "red"], ["🍌", "a banana", "yellow"], ["🍋", "a lemon", "yellow"], ["🐤", "a chick", "yellow"], ["🐸", "a frog", "green"], ["🥒", "a cucumber", "green"], ["🍀", "a clover leaf", "green"], ["🍊", "an orange", "orange"], ["🥕", "a carrot", "orange"], ["🎃", "a pumpkin", "orange"], ["🍇", "grapes", "purple"], ["🍆", "an eggplant", "purple"], ["🐷", "a pig", "pink"], ["🌸", "a cherry blossom", "pink"], ["🐻", "a bear", "brown"], ["🍫", "chocolate", "brown"], ["🌰", "a chestnut", "brown"], ["🐳", "a whale", "blue"], ["💧", "a water drop", "blue"], ["🫐", "blueberries", "blue"], ["🎱", "the 8 ball", "black"], ["🕷️", "a spider", "black"], ["☁️", "a cloud", "white"], ["🥛", "milk", "white"], ["⛄", "a snowman", "white"]].filter(o => o[0] !== "🫐");
    const o4 = ans => [ans, ...shuf(K.filter(k => k !== ans)).slice(0, 3)];
    const P = [[], [], [], [], [], [], [], [], [], []];
    K.forEach((c, i) => {
      P[0].push(C(`What color is this? ${sw(c, 0)}`, o4(c), `It is ${c}.`));
      P[1].push(C(`What color is this square? ${sw(c, 1)}`, o4(c), `It is ${c}.`));
      P[2].push(C(`Find ${c}:`, [sw(c, i % 2), ...shuf(K.filter(k => k !== c)).slice(0, 3).map(k => sw(k, i % 2))], `This is ${c}.`));
      const w = K[(i + 3) % K.length];
      P[6].push(T(`This is ${c}: ${sw(c, 0)}`, true, "True."));
      P[6].push(T(`This is ${w}: ${sw(c, 1)}`, false, `False: it is ${c}.`));
    });
    OBJ.forEach(([e, n, c], i) => {
      P[3 + (i % 2)].push(C(`What color is ${n}? <span style="font-size:1.6em">${e}</span>`, o4(c), `${n[0].toUpperCase() + n.slice(1)} is ${c}.`));
      P[5].push(T(`${n[0].toUpperCase() + n.slice(1)} ${e} is ${i % 2 ? c : K[(K.indexOf(c) + 2) % K.length]}.`, i % 2 === 1, `It is ${c}.`));
    });
    K.forEach(c => { const own = OBJ.filter(o => o[2] === c); if (own.length) P[7].push(C(`Which one is ${c}?`, [own[0][0] + " " + own[0][1], ...shuf(OBJ.filter(o => o[2] !== c)).slice(0, 3).map(o => o[0] + " " + o[1])], `The ${own[0][0]} is ${c}.`)); });
    K.forEach(c => { const own = OBJ.filter(o => o[2] === c); if (own.length > 1) P[7].push(C(`Find another ${c} thing:`, [own[1][0] + " " + own[1][1], ...shuf(OBJ.filter(o => o[2] !== c)).slice(0, 3).map(o => o[0] + " " + o[1])], `The ${own[1][0]} is ${c} too.`)); });
    [["red", "yellow", "orange"], ["blue", "yellow", "green"], ["red", "blue", "purple"], ["red", "white", "pink"], ["black", "white", "gray"]].forEach(([a, b, r]) => {
      P[8].push(C(`Mix ${a} and ${b}. What color do you get? ${sw(a, 0)} + ${sw(b, 0)}`, [r, ...shuf(K.filter(k => k !== r && k !== a && k !== b)).slice(0, 3)], `${a} + ${b} = ${r}`));
      P[8].push(T(`${a} and ${b} make ${r}.`, true, "True."));
    });
    ["The sky on a sunny day is blue. ☀️", "Grass is green. 🌱", "The sun looks yellow. 🌞", "Snow is white. ❄️", "Coal is black."].forEach(s => P[9].push(T(s, true, "True.")));
    ["Grass is purple. 🌱", "Snow is black. ❄️", "Bananas are blue. 🍌", "Frogs are pink. 🐸", "Carrots are white. 🥕"].forEach(s => P[9].push(T(s, false, "False.")));
    K.forEach((c, i) => P[9].push(C(`Which word is a color?`.replace("?", i ? ` (${i + 1})` : "?"), [c, ...shuf(["cat", "ball", "tree", "pen", "sun", "book", "car", "egg"]).slice(0, 3)], `${c} is a color.`)));
    registerLesson({
      id: "kg2-en-5", lang: "en", title: "Colors",
      intro: "The world is full of colors! Let's learn ten colors and find them around us. 🌈",
      sections: [{ icon: "🎨", h: "Our colors", html: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:.5em">${K.map(c => `<div style="text-align:center">${sw(c, 0)}<div><b>${c}</b></div><div>${OBJ.filter(o => o[2] === c).map(o => o[0]).join(" ")}</div></div>`).join("")}</div>` },
        { icon: "🧪", h: "Mixing colors", html: "<p>red + yellow = <b>orange</b><br>blue + yellow = <b>green</b><br>red + blue = <b>purple</b><br>red + white = <b>pink</b></p>" }],
      terms: K.map(c => ({ t: c, d: OBJ.filter(o => o[2] === c).map(o => o[1]).slice(0, 2).join(", ") })),
      levels: build(P.map(shuf), ["What color?", "Color squares", "Find the color", "Colors of things", "More colorful things", "True or false?", "Look carefully", "Which one is…?", "Mixing colors", "Big challenge"])
    });
  })();

  // ===== Animals =====
  (() => {
    seed = 444;
    // name, emoji, home, sound, baby, legs
    const A = [["cat", "🐱", "pet", "meow", "kitten", 4], ["dog", "🐶", "pet", "woof", "puppy", 4], ["cow", "🐄", "farm", "moo", "calf", 4], ["sheep", "🐑", "farm", "baa", "lamb", 4], ["horse", "🐎", "farm", "neigh", "foal", 4], ["hen", "🐔", "farm", "cluck", "chick", 2], ["duck", "🦆", "farm", "quack", "duckling", 2], ["pig", "🐷", "farm", "oink", "piglet", 4], ["goat", "🐐", "farm", "maa", "kid", 4], ["lion", "🦁", "wild", "roar", "cub", 4], ["tiger", "🐯", "wild", "roar", "cub", 4], ["elephant", "🐘", "wild", "trumpet", "calf", 4], ["monkey", "🐒", "wild", "ooh-ooh", "baby", 2], ["giraffe", "🦒", "wild", "", "calf", 4], ["zebra", "🦓", "wild", "", "foal", 4], ["bear", "🐻", "wild", "growl", "cub", 4], ["fish", "🐟", "sea", "", "fry", 0], ["whale", "🐋", "sea", "", "calf", 0], ["dolphin", "🐬", "sea", "click", "calf", 0], ["octopus", "🐙", "sea", "", "baby", 0], ["crab", "🦀", "sea", "", "baby", 10], ["rabbit", "🐰", "pet", "", "bunny", 4], ["bird", "🐦", "pet", "tweet", "chick", 2], ["frog", "🐸", "pond", "croak", "tadpole", 4], ["bee", "🐝", "garden", "buzz", "larva", 6], ["snake", "🐍", "wild", "hiss", "snakelet", 0], ["owl", "🦉", "wild", "hoot", "owlet", 2], ["camel", "🐪", "desert", "", "calf", 4]];
    const P = [[], [], [], [], [], [], [], [], [], []];
    const names = A.map(a => a[0]);
    const o4 = (arr, ans) => [ans, ...shuf([...new Set(arr)].filter(x => x !== ans)).slice(0, 3)];
    A.forEach(([n, e, home, snd, baby, legs], i) => {
      P[i % 2].push(C(`What animal is this? <span style="font-size:1.8em">${e}</span>`, o4(names, n), `It is a ${n}.`));
      P[2].push(C(`Find the ${n}:`, [e, ...shuf(A.filter(a => a[0] !== n).map(a => a[1])).slice(0, 3)], `The ${n} is ${e}.`));
      if (snd) P[3].push(C(`What does the ${n} ${e} say?`, o4(A.map(a => a[3]).filter(Boolean), snd), `The ${n} says "${snd}".`));
      if (snd) P[7].push(C(`Which animal says "${snd}"?`, [n + " " + e, ...shuf(A.filter(a => a[3] && a[3] !== snd).map(a => a[0] + " " + a[1])).slice(0, 3)], `The ${n} says "${snd}".`));
      P[4].push(C(`Where does the ${n} ${e} live?`, o4(["on a farm", "in the sea", "in the wild", "at home (pet)", "in a pond", "in the desert", "in a garden"], { farm: "on a farm", sea: "in the sea", wild: "in the wild", pet: "at home (pet)", pond: "in a pond", desert: "in the desert", garden: "in a garden" }[home]), `The ${n} lives ${({ farm: "on a farm", sea: "in the sea", wild: "in the wild", pet: "at home (pet)", pond: "in a pond", desert: "in the desert", garden: "in a garden" })[home]}.`));
      if (["kitten", "puppy", "lamb", "chick", "duckling", "piglet", "cub", "foal", "tadpole", "bunny", "owlet"].includes(baby) && !(baby === "chick" && n === "bird") && !(baby === "cub" && n !== "lion") && !(baby === "foal" && n !== "horse"))
        P[5].push(C(`A baby ${n} ${e} is called a…`, o4(["kitten", "puppy", "lamb", "chick", "duckling", "piglet", "cub", "foal", "tadpole", "bunny", "owlet"], baby), `A baby ${n} is a ${baby}.`));
      if (legs !== 10) P[6].push(C(`How many legs does a ${n} ${e} have?`, [legs, ...[0, 2, 4, 6, 8].filter(x => x !== legs).slice(0, 3)].map(String), `A ${n} has ${legs} legs.`));
      const wrong = A[(i + 5) % A.length][0];
      P[8].push(T(`This is a ${i % 2 ? n : wrong}: ${e}`, i % 2 === 1, `It is a ${n}.`));
    });
    [["The fish can swim. 🐟", true], ["The bird can fly. 🐦", true], ["The elephant is very small. 🐘", false], ["The giraffe has a long neck. 🦒", true], ["The snake has four legs. 🐍", false], ["The cow gives us milk. 🐄", true], ["The hen gives us eggs. 🐔", true], ["The fish lives in the desert. 🐟", false], ["The rabbit has long ears. 🐰", true], ["The camel lives in the sea. 🐪", false], ["The bee makes honey. 🐝", true], ["The lion is a pet at home. 🦁", false], ["The zebra has stripes. 🦓", true], ["The monkey likes bananas. 🐒", true], ["The whale is a tiny animal. 🐋", false]].forEach(([s, t]) => P[9].push(T(s, t, t ? "True." : "False.")));
    [["Which animal can fly?", "bird 🐦", ["cow 🐄", "fish 🐟", "pig 🐷"], "A bird has wings."], ["Which animal gives us milk?", "cow 🐄", ["lion 🦁", "frog 🐸", "snake 🐍"], "The cow gives us milk."], ["Which animal gives us eggs?", "hen 🐔", ["dog 🐶", "horse 🐎", "monkey 🐒"], "The hen gives us eggs."], ["Which animal has a long neck?", "giraffe 🦒", ["pig 🐷", "cat 🐱", "duck 🦆"], "The giraffe has a very long neck."], ["Which animal makes honey?", "bee 🐝", ["ant 🐜", "fish 🐟", "goat 🐐"], "The bee makes honey."], ["Which animal is the biggest?", "elephant 🐘", ["mouse 🐭", "cat 🐱", "rabbit 🐰"], "The elephant is the biggest land animal."], ["Which animal lives in water?", "fish 🐟", ["camel 🐪", "lion 🦁", "hen 🐔"], "The fish lives in water."], ["Which animal has 8 arms?", "octopus 🐙", ["crab 🦀", "whale 🐋", "frog 🐸"], "The octopus has eight arms."]].forEach(([q, a, w, ex]) => P[9].push(C(q, [a, ...w], ex)));
    registerLesson({
      id: "kg2-en-6", lang: "en", title: "Animals",
      intro: "Moo! Woof! Roar! Let's meet animals from the farm, the wild, the sea and our homes. 🐾",
      sections: [
        { icon: "🏡", h: "Farm animals", html: `<p style="font-size:1.2em">${A.filter(a => a[2] === "farm").map(a => a[1] + " " + a[0]).join(" · ")}</p>` },
        { icon: "🌳", h: "Wild animals", html: `<p style="font-size:1.2em">${A.filter(a => a[2] === "wild").map(a => a[1] + " " + a[0]).join(" · ")}</p>` },
        { icon: "🌊", h: "Sea animals", html: `<p style="font-size:1.2em">${A.filter(a => a[2] === "sea").map(a => a[1] + " " + a[0]).join(" · ")}</p>` },
        { icon: "🐾", h: "Pets and sounds", html: `<p>${A.filter(a => a[3]).slice(0, 12).map(a => `${a[1]} ${a[0]} says <b>${a[3]}</b>`).join("<br>")}</p>` },
        { icon: "🍼", h: "Animal babies", html: "<p>cat → kitten · dog → puppy · sheep → lamb · hen → chick · duck → duckling · pig → piglet · lion → cub · horse → foal · frog → tadpole</p>" }
      ],
      terms: [{ t: "farm", d: "cow, sheep, horse, hen" }, { t: "wild", d: "lion, tiger, elephant" }, { t: "sea", d: "fish, whale, dolphin" }, { t: "pet", d: "cat, dog, rabbit" }],
      levels: build(P.map(shuf), ["What animal is it?", "Name the animal", "Find the animal", "Animal sounds", "Where do they live?", "Animal babies", "Count the legs", "Who says that?", "True or false?", "Big challenge"])
    });
  })();
  // ===== Book units (KG2 Term 1) =====
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const opt = (right, pool) => { const out = [right]; shuf(pool).forEach(x => { if (out.length < 4 && x && !out.includes(x)) out.push(x); }); return out; };
  const ltr = w => (w.match(/[a-zA-Z]/g) || []);
  function unitPools(cfg) {
    const V = cfg.vocab.map(v => Array.isArray(v) ? { w: v[0], e: v[1] } : v);
    const genW = AB.flatMap(l => W[l]).map(w => w[0]);
    const genE = AB.flatMap(l => W[l]).map(w => w[1]);
    const words = [];
    V.forEach(v => {
      const L = ltr(v.w);
      words.push(C(`What is this? <span style="font-size:1.6em">${v.e}</span>`, opt(v.w, [...V.map(x => x.w), ...genW]), `It is ${v.w}.`));
      words.push(C(`Find the ${v.w}:`, opt(v.e, [...V.map(x => x.e), ...genE]), `${v.e} is ${v.w}.`));
      if (L.length) {
        const f = L[0].toUpperCase();
        words.push(C(`What is the first letter of "${v.w}"?`, opt(f, lettersBut(f, cfg.letters)), `"${v.w}" starts with ${f}.`));
        words.push(C(`Complete: ${v.w[0]}_${v.w.slice(2)} ${v.e}`, opt(L[1], [...cfg.letters.map(x => x.toLowerCase()), "a", "e", "i", "o", "u"]), `The word is "${v.w}".`));
        words.push(C(`How many letters are in "${v.w}"?`, opt(String(L.length), [String(L.length - 1), String(L.length + 1), String(L.length + 2)]), `"${v.w}" has ${L.length} letters.`));
      }
    });
    const sent = (cfg.sentences || []).map(s => C(`Complete: ${s[0]}`, opt(s[1], [...V.map(x => x.w), ...(cfg.extraWords || []), "is", "can", "my", "the"]), s[2]));
    const facts = (cfg.facts || []).map(f => T(f[0], f[1], f[2]));
    const pools = [["Words", shuf(words)]];
    if (sent.length) pools.push(["Sentences", sent]);
    if (facts.length) pools.push(["True or false?", facts]);
    if (cfg.days) {
      const D = [];
      DAYS.forEach((d, i) => {
        D.push(C(`Which day comes after ${d}?`, opt(DAYS[(i + 1) % 7], DAYS.filter(x => x !== DAYS[(i + 1) % 7])), `${d} then ${DAYS[(i + 1) % 7]}.`));
        D.push(C(`Which day comes before ${d}?`, opt(DAYS[(i + 6) % 7], DAYS.filter(x => x !== DAYS[(i + 6) % 7])), `${DAYS[(i + 6) % 7]} then ${d}.`));
      });
      D.push(C(`How many days are in a week?`, ["7", "5", "6", "10"], "A week has 7 days."));
      D.push(C(`Which day is the first day of the week?`, ["Saturday", "Sunday", "Monday", "Friday"], "In Egypt the week starts on Saturday."));
      pools.push(["Days of the week", shuf(D)]);
    }
    cfg.letters.forEach(x => POOLS.forEach(([n, g]) => pools.push([n, shuf(g(x, cfg.letters))])));
    return pools.filter(p => p[1] && p[1].length);
  }
  function unitLesson(cfg) {
    seed = 500 + cfg.id.length * 19;
    registerLesson({
      id: cfg.id, title: cfg.title, lang: "en", intro: cfg.intro,
      sections: cfg.sections, terms: cfg.terms,
      levels: build(unitPools(cfg).map(p => p[1]), cfg.names)
    });
  }

  const UN = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Mixed practice", "Big challenge"];
  unitLesson({
    id: "kg2-en-u1", title: "Unit 1: Little Bodies, Big Moves!", names: UN,
    intro: "Let's move our bodies! We will learn action words and the letters J and K. 🏃",
    letters: ["J", "K"],
    vocab: [["walk", "🚶"], ["run", "🏃"], ["jump", "🤸"], ["skip", "🦘"], ["kick", "🦵"], ["throw", "🤾"], ["catch", "🧤"], ["play", "🎈"]],
    sentences: [
      ["I can ...... . 🏃", "run", "I can run."],
      ["I can ...... high. 🤸", "jump", "I can jump."],
      ["I can ...... the ball. 🦵", "kick", "I can kick the ball."],
      ["I can ...... the ball. 🤾", "throw", "I can throw the ball."],
      ["I can ...... the ball. 🧤", "catch", "I can catch the ball."],
      ["I ...... with my friends. 🎈", "play", "I play with my friends."],
      ["I ...... to school. 🚶", "walk", "I walk to school."],
      ["We take ...... when we play.", "turns", "We take turns when we play."]
    ],
    facts: [
      ["I can jump.", true, "Jumping is an action."],
      ["I can fly like a bird.", false, "People cannot fly."],
      ["We take turns when we play.", true, "Taking turns is good manners."],
      ["I kick the ball with my foot.", true, "We kick with a foot."],
      ["I catch the ball with my hands.", true, "We catch with hands."],
      ["We play safely.", true, "Play safely, no pushing."],
      ["\"run\" starts with R.", true, "r-u-n."],
      ["\"jump\" starts with K.", false, "It starts with J."],
      ["\"kick\" starts with K.", true, "k-i-c-k."],
      ["\"juice\" starts with J.", true, "j-u-i-c-e."],
      ["I throw the ball with my nose.", false, "We throw with our hands."],
      ["Playing with friends is fun.", true, "Yes!"]
    ],
    sections: [
      { icon: "🔤", h: "Letters in this unit: Jj and Kk", html: "<p><b>Jj</b> — jump, juice, <b>Jad</b><br><b>Kk</b> — kick, kite, <b>Karma</b></p><p>Trace Jj and Kk, then circle the pictures that start with them.</p>" },
      { icon: "🏃", h: "Action words", html: "<p style='font-size:1.2em'>🚶 walk · 🏃 run · 🤸 jump · 🦘 skip · 🦵 kick · 🤾 throw · 🧤 catch · 🎈 play</p>" },
      { icon: "💬", h: "Say it", html: "<p>I can <b>jump</b>.<br>I can <b>run</b>.<br>I can <b>kick</b> the ball.<br>I can <b>throw</b> the ball.<br>I can <b>catch</b> the ball.<br>I <b>play</b> with my friends.</p>" },
      { icon: "🔤", h: "Letters J and K", html: "<p><b>J j</b> — juice 🧃, jeans 👖, jacket 🧥<br><b>K k</b> — key 🔑, king 🤴, koala 🐨</p>" }
    ],
    terms: [{ t: "jump", d: "go up in the air" }, { t: "catch", d: "take the ball with your hands" }, { t: "take turns", d: "wait and let others play too" }]
  });
  unitLesson({
    id: "kg2-en-u2", title: "Unit 2: Let's Get Dressed!", names: UN,
    intro: "Let's learn clothes and colours, with the letters D, M and G. 👕",
    letters: ["D", "M", "G"],
    vocab: [["T-shirt", "👕"], ["dress", "👗"], ["trousers", "👖"], ["shorts", "🩳"], ["cap", "🧢"], ["shoes", "👟"], ["socks", "🧦"], ["jacket", "🧥"]],
    sentences: [
      ["I have a yellow ...... . 👕", "T-shirt", "I have a yellow T-shirt."],
      ["My ...... is red. 👗", "dress", "My dress is red."],
      ["I put on my ...... . 👟", "shoes", "I put on my shoes."],
      ["My ...... are blue. 🧦", "socks", "My socks are blue."],
      ["I wear a ...... on my head. 🧢", "cap", "I wear a cap."],
      ["I wear a ...... when it is cold. 🧥", "jacket", "I wear a jacket."],
      ["My ...... are green. 👖", "trousers", "My trousers are green."],
      ["I take care of my ...... .", "clothes", "I take care of my clothes."]
    ],
    facts: [
      ["A cap goes on your head.", true, "We wear a cap on the head."],
      ["Shoes go on your hands.", false, "Shoes go on your feet."],
      ["We keep our clothes clean.", true, "Be clean and tidy."],
      ["\"dress\" starts with D.", true, "d-r-e-s-s."],
      ["\"cap\" starts with G.", false, "It starts with C."],
      ["\"goat\" starts with G.", true, "g-o-a-t."],
      ["\"mug\" starts with M.", true, "m-u-g."],
      ["Red and yellow are colours.", true, "Both are colours."],
      ["We wear a jacket on our feet.", false, "We wear it on the body."],
      ["\"moon\" starts with M.", true, "m-o-o-n."],
      ["We take care of our belongings.", true, "This is good manners."],
      ["Trousers are a colour.", false, "Trousers are clothes."]
    ],
    sections: [
      { icon: "🔤", h: "Letters in this unit: Dd, Mm, Gg", html: "<p><b>Dd</b> — <b>Dina</b>, dress, donkey<br><b>Mm</b> — <b>Mazen</b>, mug, mommy<br><b>Gg</b> — guitar, grass, <b>Gamila</b></p>" },
      { icon: "👕", h: "Clothes", html: "<p style='font-size:1.2em'>👕 T-shirt · 👗 dress · 👖 trousers · 🩳 shorts · 🧢 cap · 👟 shoes · 🧦 socks · 🧥 jacket</p>" },
      { icon: "🎨", h: "Colours", html: "<p>red · yellow · green · blue<br>I have a <b>yellow</b> T-shirt. My dress is <b>red</b>.</p>" },
      { icon: "🔤", h: "Letters D, M, G", html: "<p><b>D d</b> — dog 🐶, duck 🦆, door 🚪<br><b>M m</b> — moon 🌙, milk 🥛, monkey 🐒<br><b>G g</b> — goat 🐐, grapes 🍇, gift 🎁</p>" }
    ],
    terms: [{ t: "clothes", d: "what we wear" }, { t: "cap", d: "a hat we wear on the head" }, { t: "tidy", d: "clean and in order" }]
  });

  unitLesson({
    id: "kg2-en-u3", title: "Unit 3: My Week!", names: ["Words", "Sentences", "True or false?", "Days of the week", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Big challenge"],
    intro: "Let's learn the days of the week and new words, with the letters O, B, F and L. 📅",
    letters: ["O", "B", "F", "L"], days: true,
    vocab: [["bag", "🎒"], ["bus", "🚌"], ["bed", "🛏️"], ["flag", "🚩"], ["flower", "🌸"], ["lamp", "💡"], ["leaf", "🍃"], ["leg", "🦵"]],
    sentences: [
      ["What ...... is it today?", "day", "What day is it?"],
      ["...... is Sunday.", "Today", "Today is Sunday."],
      ["...... is Monday.", "Tomorrow", "Tomorrow is Monday."],
      ["...... was Saturday.", "Yesterday", "Yesterday was Saturday."],
      ["I go to the park on ...... .", "Friday", "I go to the park on Friday."],
      ["I carry my ...... to school. 🎒", "bag", "I carry my bag."],
      ["I go to school by ...... . 🚌", "bus", "I go to school by bus."],
      ["I sleep in my ...... . 🛏️", "bed", "I sleep in my bed."]
    ],
    facts: [
      ["Sunday is a day of the week.", true, "Yes."],
      ["There are 7 days in a week.", true, "Saturday to Friday."],
      ["Monday comes after Sunday.", true, "Sunday then Monday."],
      ["Friday comes before Thursday.", false, "Friday comes after Thursday."],
      ["\"orange\" starts with O.", true, "o-r-a-n-g-e."],
      ["\"bus\" starts with B.", true, "b-u-s."],
      ["\"flag\" starts with F.", true, "f-l-a-g."],
      ["\"leaf\" starts with L.", true, "l-e-a-f."],
      ["\"bag\" starts with L.", false, "It starts with B."],
      ["We go to school every day.", true, "On school days."],
      ["A bus is a colour.", false, "A bus is a vehicle."],
      ["Yesterday means the day before today.", true, "Yes."]
    ],
    sections: [
      { icon: "🔤", h: "Letters in this unit: Ff, Ll", html: "<p><b>Ff</b> — flag, flower, <b>Farida</b><br><b>Ll</b> — lamp, leaf, leg</p>" },
      { icon: "📅", h: "Days of the week", html: "<p style='font-size:1.15em'>Saturday · Sunday · Monday · Tuesday · Wednesday · Thursday · Friday</p>" },
      { icon: "💬", h: "Say it", html: "<p>What day is it?<br>Today is <b>Sunday</b>.<br>Tomorrow is <b>Monday</b>.<br>I go to the park on <b>Friday</b>.</p>" },
      { icon: "🔤", h: "Letters F, L", html: "<p><b>F f</b> — flag 🚩, flower 🌸, <b>Farida</b> 👧<br><b>L l</b> — lamp 💡, leaf 🍃, leg 🦵</p>" }
    ],
    terms: [{ t: "today", d: "this day now" }, { t: "tomorrow", d: "the day after today" }, { t: "yesterday", d: "the day before today" }]
  });
  unitLesson({
    id: "kg2-en-u4", title: "Unit 4: My Busy Day!", names: UN,
    intro: "Let's talk about our day: morning, noon and night, with the letters W, C, R and U. 🌅",
    letters: ["W", "C", "R", "U"],
    vocab: [["morning", "🌅"], ["noon", "☀️"], ["night", "🌙"], ["breakfast", "🥣"], ["lunch", "🍱"], ["dinner", "🍽️"], ["watch", "⌚"], ["rice", "🍚"], ["rabbit", "🐰"], ["umbrella", "☂️"]],
    sentences: [
      ["I get up in the ...... . 🌅", "morning", "I get up in the morning."],
      ["I have ...... in the morning. 🥣", "breakfast", "I have breakfast in the morning."],
      ["I have ...... at noon. 🍱", "lunch", "I have lunch at noon."],
      ["I have ...... at night. 🍽️", "dinner", "I have dinner at night."],
      ["I go to ...... at night. 🌙", "bed", "I go to bed at night."],
      ["I ...... TV in the evening.", "watch", "I watch TV."],
      ["I eat ...... with chicken. 🍚", "rice", "I eat rice."],
      ["I take my ...... when it rains. ☂️", "umbrella", "I take my umbrella."]
    ],
    facts: [
      ["We have breakfast in the morning.", true, "Yes."],
      ["We have lunch at noon.", true, "Yes."],
      ["We have dinner in the morning.", false, "Dinner is at night."],
      ["The sun is up at night.", false, "The sun is up in the day."],
      ["\"watch\" starts with W.", true, "w-a-t-c-h."],
      ["\"cat\" starts with C.", true, "c-a-t."],
      ["\"rabbit\" starts with R.", true, "r-a-b-b-i-t."],
      ["\"umbrella\" starts with U.", true, "u-m-b-r-e-l-l-a."],
      ["\"rice\" starts with R.", true, "r-i-c-e."],
      ["We brush our teeth at night.", true, "Good habit."],
      ["A watch tells us the time.", true, "Yes."],
      ["We eat healthy food.", true, "Good for us."]
    ],
    sections: [
      { icon: "🔤", h: "Letters in this unit: Rr, Uu", html: "<p><b>Rr</b> — rice, rabbit, ruler<br><b>Uu</b> — under, umbrella</p>" },
      { icon: "🌅", h: "My day", html: "<p>🌅 morning · ☀️ noon · 🌙 night<br>🥣 breakfast · 🍱 lunch · 🍽️ dinner</p>" },
      { icon: "💬", h: "Say it", html: "<p>I <b>get up</b> in the morning.<br>I <b>go to school</b>.<br>I <b>have breakfast</b>.<br>I <b>go to bed</b> at night.</p>" },
      { icon: "🔤", h: "Letters R, U", html: "<p><b>R r</b> — rice 🍚, rabbit 🐰, ruler 📏<br><b>U u</b> — under ⬇️, umbrella ☂️</p>" }
    ],
    terms: [{ t: "breakfast", d: "the first meal of the day" }, { t: "noon", d: "the middle of the day" }, { t: "healthy", d: "good for your body" }]
  });

  unitLesson({
    id: "kg2-en-review", title: "Review: Units 1 to 4", names: ["Words", "Sentences", "True or false?", "Days of the week", "Letters J to U", "First sound", "Find the picture", "Missing letter", "ABC order", "Big challenge"],
    intro: "Let's review Units 1 to 4: actions, clothes, days and my day! 🏆",
    letters: ["J", "K", "D", "M", "G", "O", "B", "F", "L", "W", "C", "R", "U"], days: true,
    vocab: [["jump", "🤸"], ["kick", "🦵"], ["T-shirt", "👕"], ["shoes", "👟"], ["cap", "🧢"], ["bus", "🚌"], ["flag", "🚩"], ["breakfast", "🥣"], ["night", "🌙"], ["umbrella", "☂️"]],
    sentences: [
      ["I can ...... high. 🤸", "jump", "I can jump."],
      ["I have a yellow ...... . 👕", "T-shirt", "I have a yellow T-shirt."],
      ["I go to school by ...... . 🚌", "bus", "I go to school by bus."],
      ["I have ...... in the morning. 🥣", "breakfast", "I have breakfast in the morning."],
      ["What ...... is it today?", "day", "What day is it?"],
      ["Today is ...... .", "Sunday", "Today is Sunday."],
      ["I put on my ...... . 👟", "shoes", "I put on my shoes."],
      ["I go to ...... at night. 🌙", "bed", "I go to bed at night."]
    ],
    facts: [
      ["\"jump\" starts with J.", true, "j-u-m-p."],
      ["\"kick\" starts with K.", true, "k-i-c-k."],
      ["\"dress\" starts with D.", true, "d-r-e-s-s."],
      ["\"moon\" starts with M.", true, "m-o-o-n."],
      ["\"goat\" starts with G.", true, "g-o-a-t."],
      ["\"orange\" starts with O.", true, "o-r-a-n-g-e."],
      ["\"bus\" starts with B.", true, "b-u-s."],
      ["\"flag\" starts with F.", true, "f-l-a-g."],
      ["\"leaf\" starts with L.", true, "l-e-a-f."],
      ["\"watch\" starts with W.", true, "w-a-t-c-h."],
      ["\"cat\" starts with C.", true, "c-a-t."],
      ["\"rabbit\" starts with R.", true, "r-a-b-b-i-t."],
      ["\"umbrella\" starts with U.", true, "u-m-b-r-e-l-l-a."],
      ["There are 7 days in a week.", true, "Saturday to Friday."],
      ["We have breakfast at night.", false, "Breakfast is in the morning."],
      ["Shoes go on your hands.", false, "Shoes go on your feet."]
    ],
    sections: [
      { icon: "🏃", h: "Unit 1: actions", html: "<p>walk · run · jump · skip · kick · throw · catch · play</p>" },
      { icon: "👕", h: "Unit 2: clothes and colours", html: "<p>T-shirt · dress · trousers · shorts · cap · shoes · socks · jacket<br>red · yellow · green · blue</p>" },
      { icon: "📅", h: "Unit 3: my week", html: "<p>Saturday · Sunday · Monday · Tuesday · Wednesday · Thursday · Friday<br>today · tomorrow · yesterday</p>" },
      { icon: "🌅", h: "Unit 4: my day", html: "<p>morning · noon · night · breakfast · lunch · dinner<br>I get up. I go to school. I go to bed.</p>" },
      { icon: "🔤", h: "Our letters", html: "<p style='font-size:1.4em;letter-spacing:.2em'>J K D M G O B F L W C R U</p>" }
    ],
    terms: [{ t: "actions", d: "walk, run, jump, kick, throw, catch" }, { t: "clothes", d: "T-shirt, dress, shoes, cap" }, { t: "days", d: "Saturday to Friday" }]
  });


  // ===== KG2 English – Term 2 (book unit grid, PDF pages 3-4; printed = PDF - 4) =====
  const UN2 = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Mixed practice", "Big challenge"];
  unitLesson({
    id: "kg2-en-t2u1", title: "Unit 1: Let's Eat!", names: UN2,
    intro: "Let's talk about food we like, healthy food, and the letters A, T and H. 🍎",
    letters: ["A", "T", "H"],
    vocab: [["fruits", "🍎"], ["banana", "🍌"], ["orange", "🍊"], ["vegetables", "🥕"], ["carrot", "🥕"], ["cucumber", "🥒"], ["chicken", "🍗"], ["meat", "🥩"], ["healthy", "💪"], ["alligator", "🐊"], ["truck", "🚚"], ["tooth", "🦷"], ["hippo", "🦛"]],
    sentences: [
      ["...... are healthy. 🍎", "Fruits", "Fruits are healthy."],
      ["Vegetables are healthy ...... . 🥕", "too", "Vegetables are healthy too."],
      ["I like ...... . 🍊", "oranges", "I like oranges."],
      ["I like ...... . 🍗", "chicken", "I like chicken."],
      ["I eat ...... . 🥕", "carrots", "I eat carrots."],
      ["I eat ...... . 🥩", "meat", "I eat meat."],
      ["Wash your ...... before you eat.", "hands", "Wash your hands before eating."],
      ["Say ...... when you want something.", "please", "Say please."]
    ],
    facts: [
      ["Fruits are healthy.", true, "The book says so."],
      ["Vegetables are healthy too.", true, "The book says so."],
      ["We wash our hands before and after eating.", true, "That is table manners."],
      ["We eat slowly and do not waste food.", true, "That is table manners."],
      ["We say please and thank you.", true, "Good manners."],
      ["\"apple\" starts with A.", true, "a-p-p-l-e."],
      ["\"tooth\" starts with H.", false, "It starts with T."],
      ["\"hippo\" starts with H.", true, "h-i-p-p-o."],
      ["\"alligator\" starts with A.", true, "a-l-l-i-g-a-t-o-r."],
      ["\"truck\" starts with T.", true, "t-r-u-c-k."],
      ["We throw food away.", false, "We do not waste food."],
      ["Chicken and meat are food.", true, "Yes."],
      ["An orange is a fruit.", true, "Yes."],
      ["A carrot is a fruit.", false, "A carrot is a vegetable."]
    ],
    sections: [
      { icon: "🍎", h: "Food words", html: "<p style='font-size:1.2em'>🍎 fruits · 🍌 banana · 🍊 orange · 🥕 vegetables · 🥒 cucumber · 🍗 chicken · 🥩 meat · 💪 healthy</p>" },
      { icon: "💬", h: "Say it", html: "<p><b>Fruits are healthy.</b><br><b>Vegetables are healthy too.</b><br>I like <b>oranges</b>.<br>I like <b>chicken</b>.<br>I eat <b>carrots</b>.<br>I eat <b>meat</b>.</p>" },
      { icon: "🍽️", h: "Table manners", html: "<ul><li>Wash your hands before and after eating.</li><li>Eat slowly and don't waste food.</li><li>Say <b>please</b> and <b>thank you</b>.</li></ul>" },
      { icon: "🔤", h: "Letters Aa, Tt, Hh", html: "<p><b>A a</b> — alligator 🐊, apricot, <b>Amina</b> 👧<br><b>T t</b> — tooth 🦷, truck 🚚, <b>Tarek</b> 👦<br><b>H h</b> — hippo 🦛, head, <b>Hesham</b> 👦</p>" }
    ],
    terms: [{ t: "healthy", d: "good for your body" }, { t: "waste", d: "throw food away for nothing" }, { t: "manners", d: "the polite way to behave" }]
  });
  unitLesson({
    id: "kg2-en-t2u2", title: "Unit 2: Jobs Around Us", names: UN2,
    intro: "People work all around us. Let's learn the jobs, the places they work in, and the letters S, I and N. 👩‍⚕️",
    letters: ["S", "I", "N"],
    vocab: [["doctor", "👩‍⚕️"], ["hospital", "🏥"], ["teacher", "👩‍🏫"], ["school", "🏫"], ["farmer", "🧑‍🌾"], ["farm", "🚜"], ["firefighter", "🧑‍🚒"], ["fire station", "🚒"], ["police officer", "👮"], ["police station", "🚓"], ["soap", "🧼"], ["spoon", "🥄"], ["insect", "🐞"], ["igloo", "🛖"], ["nut", "🥜"], ["nail", "🔨"]],
    sentences: [
      ["He is a ...... . 👩‍⚕️", "doctor", "He is a doctor."],
      ["He works at the ...... . 🏥", "hospital", "He works at the hospital."],
      ["She is a ...... . 👩‍🏫", "teacher", "She is a teacher."],
      ["The ...... puts out fire. 🧑‍🚒", "firefighter", "The firefighter puts out fire."],
      ["The ...... keeps us safe. 👮", "police officer", "The police officer keeps us safe."],
      ["I want to be a ...... .", "doctor", "I want to be a doctor."],
      ["The farmer works on the ...... . 🚜", "farm", "The farmer works on the farm."],
      ["We wash with ...... . 🧼", "soap", "We wash with soap."]
    ],
    facts: [
      ["A doctor works at the hospital.", true, "The book says so."],
      ["A teacher works at the school.", true, "Yes."],
      ["A firefighter puts out fire.", true, "The book says so."],
      ["A police officer keeps us safe.", true, "The book says so."],
      ["A farmer works on the farm.", true, "Yes."],
      ["We respect all jobs.", true, "That is the unit's value."],
      ["\"soap\" starts with S.", true, "s-o-a-p."],
      ["\"insect\" starts with N.", false, "It starts with I."],
      ["\"nail\" starts with N.", true, "n-a-i-l."],
      ["\"igloo\" starts with I.", true, "i-g-l-o-o."],
      ["\"spoon\" starts with S.", true, "s-p-o-o-n."],
      ["A doctor helps sick people.", true, "Yes."],
      ["Only one job is important.", false, "All jobs are important."],
      ["We can dream about our job when we grow up.", true, "Have a dream job."]
    ],
    sections: [
      { icon: "👩‍⚕️", h: "Jobs and places", html: "<ul><li><b>doctor</b> — hospital 🏥</li><li><b>teacher</b> — school 🏫</li><li><b>farmer</b> — farm 🚜</li><li><b>firefighter</b> — fire station 🚒</li><li><b>police officer</b> — police station 🚓</li></ul>" },
      { icon: "💬", h: "Say it", html: "<p><b>He is a doctor.</b><br><b>He works at the hospital.</b><br><b>She is a teacher.</b><br><b>The firefighter puts out fire.</b><br><b>The police officer keeps us safe.</b><br><b>I want to be a …</b></p>" },
      { icon: "💛", h: "Respect all jobs", html: "<p>Every job helps us. Respect all jobs, and have a dream job of your own.</p>" },
      { icon: "🔤", h: "Letters Ss, Ii, Nn", html: "<p><b>S s</b> — <b>Sara</b> 👧, soap 🧼, spoon 🥄<br><b>I i</b> — <b>Iman</b> 👧, insect 🐞, igloo 🛖<br><b>N n</b> — nail 🔨, nuts 🥜, <b>Nader</b> 👦</p>" }
    ],
    terms: [{ t: "job", d: "the work a person does" }, { t: "respect", d: "show that you value someone" }, { t: "dream job", d: "the job you wish to have" }]
  });
  unitLesson({
    id: "kg2-en-t2u3", title: "Unit 3: The Sky Above!", names: UN2,
    intro: "Look up! Space, planets, the sun and the moon — with the letters P, E and Y. 🚀",
    letters: ["P", "E", "Y"],
    vocab: [["space", "🌌"], ["sky", "🌤️"], ["sun", "☀️"], ["moon", "🌙"], ["stars", "⭐"], ["planets", "🪐"], ["Earth", "🌍"], ["rocket", "🚀"], ["spaceship", "🛸"], ["astronaut", "🧑‍🚀"], ["popcorn", "🍿"], ["puzzle", "🧩"], ["pencil", "✏️"], ["egg", "🥚"], ["elephant", "🐘"], ["elbow", "💪"], ["yellow", "💛"], ["yo-yo", "🪀"]],
    sentences: [
      ["There are many ...... in space. 🪐", "planets", "There are many planets in space."],
      ["We live on ...... . 🌍", "Earth", "We live on Earth."],
      ["An ...... flies in a spaceship. 🧑‍🚀", "astronaut", "An astronaut flies in a spaceship."],
      ["The ...... shines in the sky. ☀️", "sun", "The sun shines in the sky."],
      ["We see the ...... at night. 🌙", "moon", "We see the moon at night."],
      ["A ...... goes up into space. 🚀", "rocket", "A rocket goes into space."],
      ["The ...... is yellow. 💛", "sun", "The sun is yellow."],
      ["We look up at the ...... . 🌤️", "sky", "We look up at the sky."]
    ],
    facts: [
      ["There are many planets in space.", true, "The book says so."],
      ["We live on Earth.", true, "The book says so."],
      ["An astronaut flies in a spaceship.", true, "The book says so."],
      ["The sun is a star.", true, "Yes."],
      ["We see the stars at night.", true, "Yes."],
      ["We keep the Earth clean.", true, "That is the unit's value."],
      ["We throw trash on the ground.", false, "We don't throw trash; keep the Earth clean."],
      ["We save water.", true, "Good habit."],
      ["We plant trees.", true, "Good habit."],
      ["\"pencil\" starts with P.", true, "p-e-n-c-i-l."],
      ["\"elephant\" starts with Y.", false, "It starts with E."],
      ["\"yellow\" starts with Y.", true, "y-e-l-l-o-w."],
      ["\"egg\" starts with E.", true, "e-g-g."],
      ["The moon is in the sky.", true, "Yes."]
    ],
    sections: [
      { icon: "🌌", h: "Space words", html: "<p style='font-size:1.2em'>🌌 space · 🌤️ sky · ☀️ sun · 🌙 moon · ⭐ stars · 🪐 planets · 🌍 Earth · 🚀 rocket · 🛸 spaceship · 🧑‍🚀 astronaut</p>" },
      { icon: "💬", h: "Say it", html: "<p><b>There are many planets in space.</b><br><b>We live on Earth.</b><br><b>An astronaut flies in a spaceship.</b></p>" },
      { icon: "🌍", h: "Take care of our Earth", html: "<ul><li>Keep the Earth clean.</li><li>Don't throw trash.</li><li>Save water and plant trees.</li><li>Share with your friends.</li></ul>" },
      { icon: "🔤", h: "Letters Pp, Ee, Yy", html: "<p><b>P p</b> — popcorn 🍿, pencil ✏️, puzzle 🧩<br><b>E e</b> — egg 🥚, elephant 🐘, elbow<br><b>Y y</b> — yellow 💛, yo-yo 🪀, <b>Yasmine</b> 👧</p>" }
    ],
    terms: [{ t: "planet", d: "a big round world in space" }, { t: "astronaut", d: "a person who travels to space" }, { t: "Earth", d: "the planet we live on" }]
  });
  unitLesson({
    id: "kg2-en-t2u4", title: "Unit 4: Summer Time!", names: UN2,
    intro: "Summer, the beach and the sea — with the letters V, Q, Z and X. 🏖️",
    letters: ["V", "Q", "Z", "X"],
    vocab: [["summer", "☀️"], ["hot", "🔥"], ["pool", "🏊"], ["beach", "🏖️"], ["sea", "🌊"], ["swimming", "🏊"], ["sand", "🏝️"], ["bucket", "🪣"], ["sandcastle", "🏰"], ["seashell", "🐚"], ["van", "🚐"], ["vase", "🏺"], ["queen", "👸"], ["quiet", "🤫"], ["zebra", "🦓"], ["zoo", "🦁"], ["zipper", "🧥"], ["box", "📦"], ["six", "6️⃣"]],
    sentences: [
      ["In summer the weather is ...... . ☀️", "hot", "In summer the weather is hot."],
      ["We go to the ...... . 🏖️", "beach", "We go to the beach."],
      ["We swim in the ...... . 🌊", "sea", "We swim in the sea."],
      ["I build a ...... on the beach. 🏰", "sandcastle", "I build a sandcastle on the beach."],
      ["I put sand in my ...... . 🪣", "bucket", "I put sand in my bucket."],
      ["We swim safely in the ...... . 🌊", "sea", "Swim safely in the sea."],
      ["We play nicely and take ...... .", "turns", "Take turns."],
      ["I take care of my ...... .", "belongings", "Take care of your belongings."]
    ],
    facts: [
      ["In summer the weather is hot.", true, "The book says so."],
      ["We go to the beach in summer.", true, "The book says so."],
      ["We swim in the sea.", true, "The book says so."],
      ["I build a sandcastle on the beach.", true, "The book says so."],
      ["We swim safely in the sea.", true, "That is the unit's value."],
      ["We take care of our belongings.", true, "Yes."],
      ["We play nicely and take turns.", true, "Yes."],
      ["\"van\" starts with V.", true, "v-a-n."],
      ["\"zebra\" starts with X.", false, "It starts with Z."],
      ["\"queen\" starts with Q.", true, "q-u-e-e-n."],
      ["\"box\" ends with X.", true, "b-o-x."],
      ["\"six\" has the letter X.", true, "s-i-x."],
      ["\"quiet\" starts with Q.", true, "q-u-i-e-t."],
      ["Summer is cold.", false, "Summer is hot."],
      ["We swim in the sand.", false, "We swim in the sea."]
    ],
    sections: [
      { icon: "🏖️", h: "Summer words", html: "<p style='font-size:1.2em'>☀️ summer · 🔥 hot · 🏖️ beach · 🌊 sea · 🪣 bucket · 🏰 sandcastle · 🐚 seashell · 🏊 swimming</p>" },
      { icon: "💬", h: "Say it", html: "<p><b>In summer the weather is hot.</b><br><b>We go to the beach.</b><br><b>We swim in the sea.</b><br><b>I build a sandcastle on the beach.</b></p>" },
      { icon: "🧴", h: "Summer manners", html: "<ul><li>Swim safely in the sea.</li><li>Take care of your belongings.</li><li>Play nicely and take turns.</li></ul>" },
      { icon: "🔤", h: "Letters Vv, Qq, Zz, Xx", html: "<p><b>V v</b> — vegetables 🥕, van 🚐, vase 🏺<br><b>Q q</b> — queen 👸, quiet 🤫<br><b>Z z</b> — zebra 🦓, zipper, zoo 🦁<br><b>X x</b> — box 📦, x-ray, six 6️⃣</p>" }
    ],
    terms: [{ t: "beach", d: "the sand next to the sea" }, { t: "belongings", d: "the things that are yours" }, { t: "take turns", d: "wait and let others play too" }]
  });
  unitLesson({
    id: "kg2-en-t2review", title: "Review: Units 1 to 4", names: ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Numbers 11 to 20", "Big challenge"],
    intro: "We review the four units: food, jobs, space and summer — all thirteen letters and the numbers from 11 to 20. 🎉",
    letters: ["A", "T", "H", "S", "I", "N", "P", "E", "Y", "V", "Q", "Z", "X"],
    vocab: [["fruits", "🍎"], ["carrot", "🥕"], ["doctor", "👩‍⚕️"], ["teacher", "👩‍🏫"], ["firefighter", "🧑‍🚒"], ["planets", "🪐"], ["astronaut", "🧑‍🚀"], ["rocket", "🚀"], ["beach", "🏖️"], ["sandcastle", "🏰"], ["queen", "👸"], ["zebra", "🦓"]],
    sentences: [
      ["Fruits are ...... . 🍎", "healthy", "Fruits are healthy."],
      ["He is a ...... . 👩‍⚕️", "doctor", "He is a doctor."],
      ["We live on ...... . 🌍", "Earth", "We live on Earth."],
      ["In summer the weather is ...... . ☀️", "hot", "In summer the weather is hot."],
      ["We swim in the ...... . 🌊", "sea", "We swim in the sea."],
      ["The ...... keeps us safe. 👮", "police officer", "The police officer keeps us safe."],
      ["An ...... flies in a spaceship. 🧑‍🚀", "astronaut", "An astronaut flies in a spaceship."],
      ["We go to the ...... in summer. 🏖️", "beach", "We go to the beach."]
    ],
    facts: [
      ["Fruits and vegetables are healthy.", true, "Unit 1."],
      ["We respect all jobs.", true, "Unit 2."],
      ["We live on Earth.", true, "Unit 3."],
      ["In summer the weather is hot.", true, "Unit 4."],
      ["We keep the Earth clean.", true, "Unit 3."],
      ["We take turns when we play.", true, "Units 2 and 4."],
      ["\"queen\" starts with Q.", true, "q-u-e-e-n."],
      ["\"zebra\" starts with X.", false, "It starts with Z."],
      ["\"yellow\" starts with Y.", true, "y-e-l-l-o-w."],
      ["\"insect\" starts with I.", true, "i-n-s-e-c-t."],
      ["\"box\" ends with X.", true, "b-o-x."],
      ["\"doctor\" starts with D.", true, "d-o-c-t-o-r."],
      ["\"planet\" starts with P.", true, "p-l-a-n-e-t."],
      ["\"van\" starts with V.", true, "v-a-n."]
    ],
    sections: [
      { icon: "🎉", h: "The four units", html: "<ul><li><b>Unit 1 Let's Eat!</b> — fruits, vegetables, healthy, table manners.</li><li><b>Unit 2 Jobs Around Us</b> — doctor, teacher, farmer, firefighter, police officer.</li><li><b>Unit 3 The Sky Above!</b> — space, planets, Earth, rocket, astronaut.</li><li><b>Unit 4 Summer Time!</b> — summer, beach, sea, sandcastle.</li></ul>" },
      { icon: "🔤", h: "The thirteen letters", html: "<p><b>Aa · Tt · Hh · Ss · Ii · Nn · Pp · Ee · Yy · Vv · Qq · Zz · Xx</b></p>" },
      { icon: "🔢", h: "Numbers 11 to 20", html: "<p><b>11 12 13 14 15 16 17 18 19 20</b></p>" }
    ],
    terms: [{ t: "review", d: "go over what we learned again" }, { t: "healthy", d: "good for your body" }, { t: "astronaut", d: "a person who travels to space" }]
  });


  // ===== KG2 English Term 1 – the four unit reviews (book folios 30, 56, 82, 105; PDF = folio + 4) =====
  const UNR = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Mixed practice", "Big challenge"];
  unitLesson({
    id: "kg2-en-r1", title: "Unit 1 Review", names: UNR,
    intro: "Unit 1 review: trace and match the letters K and J, circle what you can do, and colour the numbers 1 and 2. ✏️",
    letters: ["J", "K"],
    vocab: [["run", "🏃"], ["jump", "🤸"], ["kick", "🦵"], ["throw", "🤾"], ["skip", "🪢"], ["walk", "🚶"], ["play", "⚽"], ["catch", "🧤"]],
    sentences: [
      ["I can ...... the ball. 🦵", "kick", "I can kick the ball."],
      ["I can ...... the ball. 🤾", "throw", "I can throw the ball."],
      ["I can ...... the ball. 🧤", "catch", "I can catch the ball."],
      ["I can ...... with a rope. 🪢", "skip", "I can skip with a rope."],
      ["I can ...... high. 🤸", "jump", "I can jump high."],
      ["I can ...... fast. 🏃", "run", "I can run fast."],
      ["We colour number 1 with ...... .", "red", "Number 1 is red."],
      ["We colour number 2 with ...... .", "blue", "Number 2 is blue."]
    ],
    facts: [
      ["\"K\" is for kite.", true, "K-kite."],
      ["\"J\" is for juice.", true, "J-juice."],
      ["\"J\" is for jump.", true, "j-u-m-p."],
      ["\"K\" is for kick.", true, "k-i-c-k."],
      ["We colour number 1 with red.", true, "The page says so."],
      ["We colour number 2 with blue.", true, "The page says so."],
      ["The page has four circles with the number 1.", true, "Count them: four."],
      ["The page has six circles with the number 2.", true, "Count them: six."],
      ["I can fly like a bird.", false, "People cannot fly."],
      ["We take turns when we play.", true, "Good manners."],
      ["\"run\" starts with J.", false, "It starts with R."],
      ["\"skip\" starts with K.", false, "It starts with S."]
    ],
    sections: [
      { icon: "✏️", h: "Trace, match, and color", html: "<p><b>K k</b> — the boy jumping and running.<br><b>J j</b> — the girl kicking the football.</p>" },
      { icon: "⭕", h: "Circle what you can do", html: "<p>The page shows children <b>skipping</b>, <b>kicking</b>, <b>running</b>, <b>throwing</b> and <b>jumping</b>. Circle what you can do.</p>" },
      { icon: "🎨", h: "Colour the numbers", html: "<p>Colour number <b>1</b> with <b style='color:#d32f2f'>red</b> and number <b>2</b> with <b style='color:#1565c0'>blue</b>. There are four 1s and six 2s on the page.</p>" }
    ],
    terms: [{ t: "trace", d: "go over the dotted line" }, { t: "match", d: "join the two that belong together" }, { t: "review", d: "go over what we learned" }]
  });
  unitLesson({
    id: "kg2-en-r2", title: "Unit 2 Review", names: UNR,
    intro: "Unit 2 review: trace D, M and G, circle the clothes, and count the balloons. ✏️",
    letters: ["D", "M", "G"],
    vocab: [["donkey", "🫏"], ["mother", "👩"], ["guitar", "🎸"], ["trousers", "👖"], ["dress", "👗"], ["shorts", "🩳"], ["T-shirt", "👕"], ["chair", "🪑"], ["car", "🚗"], ["butterfly", "🦋"], ["balloon", "🎈"]],
    sentences: [
      ["\"D\" is for ...... . 🫏", "donkey", "D-donkey."],
      ["\"M\" is for ...... . 👩", "mother", "M-mother."],
      ["\"G\" is for ...... . 🎸", "guitar", "G-guitar."],
      ["A ...... is a clothing item. 👗", "dress", "A dress is clothing."],
      ["...... are clothing items. 👖", "Trousers", "Trousers are clothing."],
      ["A ...... is a clothing item. 👕", "T-shirt", "A T-shirt is clothing."],
      ["A ...... is not clothing. 🚗", "car", "A car is not clothing."],
      ["A ...... is not clothing. 🦋", "butterfly", "A butterfly is not clothing."]
    ],
    facts: [
      ["Trousers, a dress, shorts and a T-shirt are clothing.", true, "Circle those on the page."],
      ["A chair is clothing.", false, "A chair is furniture."],
      ["A car is clothing.", false, "A car is not clothing."],
      ["\"donkey\" starts with D.", true, "d-o-n-k-e-y."],
      ["\"mother\" starts with M.", true, "m-o-t-h-e-r."],
      ["\"guitar\" starts with G.", true, "g-u-i-t-a-r."],
      ["\"dress\" starts with D.", true, "d-r-e-s-s."],
      ["\"shorts\" starts with S.", true, "s-h-o-r-t-s."],
      ["The first box of balloons has three balloons.", true, "Count them: three."],
      ["The second box has five balloons.", true, "Count them: five."],
      ["The third box has four balloons.", true, "Count them: four."],
      ["The dotted numbers on the page are in the same order as the boxes.", false, "No: the numbers are 4, 3, 5 but the boxes hold 3, 5, 4."]
    ],
    sections: [
      { icon: "✏️", h: "Trace, match, and color", html: "<p><b>D d</b> — the donkey.<br><b>M m</b> — the mother and her baby.<br><b>G g</b> — the guitar.</p>" },
      { icon: "⭕", h: "Circle the clothing items", html: "<p>On the page: trousers, a chair, a dress, a car, shorts, a butterfly and a T-shirt. The clothing items are <b>trousers</b>, <b>dress</b>, <b>shorts</b> and <b>T-shirt</b>.</p>" },
      { icon: "🎈", h: "Count, match, and trace", html: "<p>The boxes hold <b>3</b>, <b>5</b> and <b>4</b> balloons. The dotted numbers below are <b>4</b>, <b>3</b> and <b>5</b> — the book prints them out of order, so match each box to its own number.</p>" }
    ],
    terms: [{ t: "clothing", d: "the things we wear" }, { t: "count", d: "say how many" }, { t: "match", d: "join the two that belong together" }]
  });
  unitLesson({
    id: "kg2-en-r3", title: "Unit 3 Review", names: UNR,
    intro: "Unit 3 review: trace O, B, F and E, colour the days of the week rocket, and count the circles. ✏️",
    letters: ["O", "B", "F", "E"],
    vocab: [["orange", "🍊"], ["flower", "🌸"], ["house", "🏠"], ["lamp", "💡"], ["rocket", "🚀"], ["days", "📅"], ["circle", "⭕"], ["six", "6️⃣"], ["seven", "7️⃣"], ["eight", "8️⃣"]],
    sentences: [
      ["\"O\" is for ...... . 🍊", "orange", "O-orange."],
      ["\"F\" is for ...... . 🌸", "flower", "F-flower."],
      ["\"B\" is for ...... . 🏠", "house", "Hmm — the house is on the B line, but \"house\" starts with H."],
      ["The rocket has the days of the ...... . 📅", "week", "The days of the week."],
      ["The first group has ...... circles. ⭕", "six", "Count them: six."],
      ["The second group has ...... circles. ⭕", "seven", "Count them: seven."],
      ["The third group has ...... circles. ⭕", "eight", "Count them: eight."],
      ["\"E\" is for ...... .", "elephant", "E-elephant."]
    ],
    facts: [
      ["\"orange\" starts with O.", true, "o-r-a-n-g-e."],
      ["\"flower\" starts with F.", true, "f-l-o-w-e-r."],
      ["\"elephant\" starts with E.", true, "e-l-e-p-h-a-n-t."],
      ["\"ball\" starts with B.", true, "b-a-l-l."],
      ["The rocket on the page has the days of the week.", true, "The page says so."],
      ["The first group of circles is six.", true, "Count them."],
      ["The second group is seven.", true, "Count them."],
      ["The third group is eight.", true, "Count them."],
      ["There are seven days in a week.", true, "Sunday to Saturday."],
      ["\"house\" starts with B.", false, "It starts with H."],
      ["The page has four pictures: a house, an orange, a lamp and a flower.", true, "That is what is drawn."],
      ["None of the four pictures on the page starts with B.", true, "True as printed: house, orange, lamp, flower."]
    ],
    sections: [
      { icon: "✏️", h: "Trace, match, and color", html: "<p>Letters: <b>O o</b>, <b>B b</b>, <b>F f</b>, <b>E e</b>.<br>Pictures: a <b>house</b>, an <b>orange</b>, a <b>lamp</b>, a <b>flower</b>.</p><p>Two matches are clear: <b>O o — orange</b> and <b>F f — flower</b>.</p>" },
      { icon: "🚀", h: "Colour the days of the week rocket", html: "<p>The rocket carries the seven days of the week.</p>" },
      { icon: "⭕", h: "Count and circle the correct number", html: "<p>Three groups of circles: <b>6</b>, <b>7</b> and <b>8</b>. Circle the number that matches each group.</p>" }
    ],
    terms: [{ t: "week", d: "seven days" }, { t: "match", d: "join the two that belong together" }, { t: "count", d: "say how many" }]
  });
  unitLesson({
    id: "kg2-en-r4", title: "Unit 4 Review", names: UNR,
    intro: "Unit 4 review: trace W, R, C and U, put the day in order, and count the leaves and the flowers. ✏️",
    letters: ["W", "R", "C", "U"],
    vocab: [["watch", "⌚"], ["umbrella", "☂️"], ["cat", "🐱"], ["ruler", "📏"], ["wake up", "🌅"], ["breakfast", "🥣"], ["school", "🏫"], ["leaves", "🍃"], ["flowers", "🌺"]],
    sentences: [
      ["\"W\" is for ...... . ⌚", "watch", "W-watch."],
      ["\"U\" is for ...... . ☂️", "umbrella", "U-umbrella."],
      ["\"C\" is for ...... . 🐱", "cat", "C-cat."],
      ["In the morning we ...... . 🌅", "wake up", "First we wake up."],
      ["Then we have ...... . 🥣", "breakfast", "Then breakfast."],
      ["Then we go to ...... . 🏫", "school", "Then school."],
      ["There are ...... leaves on the page. 🍃", "ten", "Count them: ten."],
      ["There are ...... flowers on the page. 🌺", "nine", "Count them: nine."]
    ],
    facts: [
      ["\"watch\" starts with W.", true, "w-a-t-c-h."],
      ["\"umbrella\" starts with U.", true, "u-m-b-r-e-l-l-a."],
      ["\"cat\" starts with C.", true, "c-a-t."],
      ["\"ruler\" starts with R.", true, "r-u-l-e-r."],
      ["We wake up first, then we have breakfast, then we go to school.", true, "That is the right order."],
      ["We go to school before we wake up.", false, "First we wake up."],
      ["The page has ten leaves.", true, "Count them: ten."],
      ["The page has nine flowers.", true, "Count them: nine."],
      ["Ten is more than nine.", true, "10 > 9."],
      ["\"rabbit\" starts with R.", true, "r-a-b-b-i-t."],
      ["\"window\" starts with W.", true, "w-i-n-d-o-w."],
      ["\"bus\" starts with C.", false, "It starts with B."]
    ],
    sections: [
      { icon: "✏️", h: "Trace, match, and color", html: "<p><b>W w</b> — the watch ⌚.<br><b>R r</b> — the strip on the page.<br><b>C c</b> — the cat 🐱.<br><b>U u</b> — the umbrella ☂️.</p>" },
      { icon: "🌅", h: "Arrange the daily routine", html: "<p>The page numbers the pictures 1, 2, 3: going to school, waking up, having breakfast. The right order of the day is <b>wake up → breakfast → school</b>.</p>" },
      { icon: "🍃", h: "Count, match, and trace", html: "<p><b>10</b> leaves and <b>9</b> flowers. Trace the matching numbers.</p>" }
    ],
    terms: [{ t: "routine", d: "the things we do every day in order" }, { t: "order", d: "what comes first, next and last" }, { t: "count", d: "say how many" }]
  });


  // ===== KG2 English Term 1 – back matter, part 1 (book folios 102-107; PDF = folio + 4) =====
  const UBM = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Mixed practice", "Big challenge"];
  unitLesson({
    id: "kg2-en-bm1", title: "It's Practice Time!", names: UBM,
    intro: "It's practice time! Good actions, the daily routine, and the Routine Champion Medal. 🏅",
    letters: ["B", "C", "E"],
    vocab: [["brush", "🪥"], ["teeth", "🦷"], ["clean", "🧹"], ["room", "🛏️"], ["healthy", "🥗"], ["eat", "🍽️"], ["medal", "🏅"], ["smiley", "🙂"], ["toys", "🧸"], ["routine", "📅"]],
    sentences: [
      ["Did you ...... your teeth? 🪥", "brush", "Did you brush your teeth?"],
      ["Did you ...... healthy? 🥗", "eat", "Did you eat healthy?"],
      ["Did you ...... your room? 🧹", "clean", "Did you clean your room?"],
      ["I ...... my teeth every morning.", "brush", "Good action!"],
      ["I ...... my toys in the box.", "clean", "A clean room is a good action."],
      ["A ...... of vegetables is healthy. 🥗", "plate", "Vegetables are healthy."],
      ["If you did all three, you get the Routine Champion ...... . 🏅", "Medal", "The page says so."],
      ["A ...... face means a good action. 🙂", "smiley", "Smiley = good."]
    ],
    facts: [
      ["Brushing your teeth is a good action.", true, "The page circles the smiley."],
      ["A messy room is a good action.", false, "Clean your room."],
      ["Eating healthy food is a good action.", true, "The page circles the smiley."],
      ["Cleaning your room is a good action.", true, "The page says so."],
      ["The page asks: Did you brush your teeth?", true, "Read the page."],
      ["The page asks: Did you eat healthy?", true, "Read the page."],
      ["The page asks: Did you clean your room?", true, "Read the page."],
      ["The medal on the page is called the Routine Champion Medal.", true, "Read the medal."],
      ["We should eat sweets all day.", false, "Eat healthy food."],
      ["Knowing what to do each day helps us.", true, "That is the page's question."],
      ["\"brush\" starts with B.", true, "b-r-u-s-h."],
      ["\"clean\" starts with C.", true, "c-l-e-a-n."]
    ],
    sections: [
      { icon: "🙂", h: "Circle the smiley face for the good actions", html: "<p>1. A girl <b>brushing her teeth</b>.<br>2. A <b>messy room</b> with toys on the floor.<br>3. A boy <b>eating a healthy meal</b>.</p>" },
      { icon: "🖍️", h: "Color the smiley faces", html: "<p>Did you <b>brush your teeth</b>? Did you <b>eat healthy</b>? Did you <b>clean your room</b>?</p><p>If you colored all 3 smiley faces, you deserve the <b>Routine Champion Medal</b> — color it. 🏅</p>" },
      { icon: "💬", h: "Discuss with your teacher", html: "<p><b>Why is it important to know what to do each day?</b></p>" }
    ],
    terms: [{ t: "routine", d: "what we do every day, in order" }, { t: "healthy", d: "good for your body" }, { t: "medal", d: "a prize you wear" }]
  });
  unitLesson({
    id: "kg2-en-bm2", title: "Gamila and Omneya: My Daily Routine", names: UBM,
    intro: "Listen to Gamila and Omneya talk about their daily routine. 🗣️",
    letters: ["G", "O", "S"],
    vocab: [["morning", "🌅"], ["noon", "☀️"], ["night", "🌙"], ["breakfast", "🥣"], ["lunch", "🍽️"], ["dinner", "🍲"], ["school", "🏫"], ["bed", "🛏️"], ["routine", "📅"], ["after", "➡️"]],
    sentences: [
      ["Good ...... , Omneya! 🌅", "morning", "Gamila says: Good morning, Omneya!"],
      ["Tell me about your daily ...... .", "routine", "Gamila asks about the routine."],
      ["I get up in the ...... . 🌅", "morning", "Omneya gets up in the morning."],
      ["Me too! I have ...... . 🥣", "breakfast", "Gamila has breakfast too."],
      ["Then, I go to ...... . 🏫", "school", "Omneya goes to school."],
      ["At ...... , I have lunch. ☀️", "noon", "Omneya has lunch at noon."],
      ["At ...... , I have dinner. 🌙", "night", "Gamila has dinner at night."],
      ["What do you do ...... dinner?", "after", "Omneya asks: what do you do after dinner?"],
      ["I go to ...... . 🛏️", "bed", "Gamila goes to bed."]
    ],
    facts: [
      ["Gamila says good morning first.", true, "Read the story."],
      ["Omneya gets up in the morning.", true, "Read the story."],
      ["Gamila has breakfast.", true, "She says: Me too! I have breakfast."],
      ["Omneya goes to school.", true, "Read the story."],
      ["Omneya has lunch at noon.", true, "Read the story."],
      ["Gamila has dinner at night.", true, "Read the story."],
      ["Gamila goes to bed after dinner.", true, "The last line."],
      ["Omneya has dinner at noon.", false, "She has lunch at noon."],
      ["The two girls talk about their daily routine.", true, "That is the title."],
      ["Gamila goes to school.", true, "She says: I go to school too!"],
      ["\"morning\" starts with M.", true, "m-o-r-n-i-n-g."],
      ["\"school\" starts with S.", true, "s-c-h-o-o-l."]
    ],
    sections: [
      { icon: "🗣️", h: "The story — read it out loud", html: "<p><b>Gamila:</b> Good morning, Omneya!<br><b>Omneya:</b> Good morning, Gamila!<br><b>Gamila:</b> Tell me about your daily routine.<br><b>Omneya:</b> I get up in the morning.<br><b>Gamila:</b> Me too! I have breakfast.<br><b>Omneya:</b> Then, I go to school.<br><b>Gamila:</b> I go to school too!<br><b>Omneya:</b> At noon, I have lunch.<br><b>Gamila:</b> At night, I have dinner.<br><b>Omneya:</b> What do you do after dinner?<br><b>Gamila:</b> I go to bed.</p>" },
      { icon: "👂", h: "Listen and talk", html: "<p>The page says: <b>Listen and talk about your daily routine.</b></p>" }
    ],
    terms: [{ t: "routine", d: "what we do every day, in order" }, { t: "noon", d: "the middle of the day" }, { t: "after", d: "later than" }]
  });
  unitLesson({
    id: "kg2-en-bm3", title: "Story Questions: When Do We…?", names: UBM,
    intro: "Think back to the story. Listen and circle the correct answer. 👂",
    letters: ["B", "L", "D"],
    vocab: [["breakfast", "🥣"], ["lunch", "🍽️"], ["dinner", "🍲"], ["morning", "🌅"], ["noon", "☀️"], ["night", "🌙"], ["bed", "🛏️"], ["school", "🏫"]],
    sentences: [
      ["We have breakfast in the ...... . 🥣", "morning", "Breakfast is in the morning."],
      ["We have lunch at ...... . 🍽️", "noon", "Lunch is at noon."],
      ["We have dinner at ...... . 🍲", "night", "Dinner is at night."],
      ["In the morning, we go to ...... . 🏫", "school", "In the morning we go to school."],
      ["At night, we go to ...... . 🛏️", "bed", "At night we go to bed."],
      ["We have ...... in the middle of the day.", "lunch", "Lunch is at noon."],
      ["We have ...... in the evening.", "dinner", "Dinner is at night."],
      ["We ...... up in the morning.", "get", "I get up in the morning."]
    ],
    facts: [
      ["We have breakfast in the morning.", true, "The page circles morning."],
      ["We have lunch at noon.", true, "The page circles noon."],
      ["We have dinner at night.", true, "The page circles night."],
      ["In the morning, we go to school.", true, "The page circles school."],
      ["We have breakfast at night.", false, "Breakfast is in the morning."],
      ["We have lunch in the morning.", false, "Lunch is at noon."],
      ["We go to bed in the morning.", false, "We go to bed at night."],
      ["The page has four questions.", true, "Count them: 1, 2, 3, 4."],
      ["\"breakfast\" starts with B.", true, "b-r-e-a-k-f-a-s-t."],
      ["\"lunch\" starts with L.", true, "l-u-n-c-h."],
      ["\"dinner\" starts with D.", true, "d-i-n-n-e-r."],
      ["\"noon\" starts with N.", true, "n-o-o-n."]
    ],
    sections: [
      { icon: "1️⃣", h: "1- We have breakfast in the .......... .", html: "<p>( <b>morning</b> – night )</p>" },
      { icon: "2️⃣", h: "2- We have lunch at .......... .", html: "<p>( morning – <b>noon</b> )</p>" },
      { icon: "3️⃣", h: "3- We have dinner at .......... .", html: "<p>( <b>night</b> – noon )</p>" },
      { icon: "4️⃣", h: "4- In the morning, we go to .......... .", html: "<p>( bed – <b>school</b> )</p>" }
    ],
    terms: [{ t: "noon", d: "the middle of the day" }, { t: "morning", d: "the start of the day" }, { t: "night", d: "the dark part of the day" }]
  });
  unitLesson({
    id: "kg2-en-bm4", title: "My Day Song", names: UBM,
    intro: "Sing and clap! Act out the actions as you sing My Day Song. 🎵",
    letters: ["S", "B", "C"],
    vocab: [["get up", "🌅"], ["cup", "🥛"], ["breakfast", "🥣"], ["school", "🏫"], ["learn", "📚"], ["play", "⚽"], ["lunch", "🍽️"], ["dinner", "🍲"], ["bed", "🛏️"], ["winner", "🏆"]],
    sentences: [
      ["In the morning, I get ...... . 🌅", "up", "In the morning, I get up."],
      ["Have my breakfast, drink from my ...... . 🥛", "cup", "Drink from my cup."],
      ["I go to school, I ...... and play. 📚", "learn", "I learn and play."],
      ["Then have ...... in the middle of the day. 🍽️", "lunch", "Lunch in the middle of the day."],
      ["Night is when I have my ...... . 🍲", "dinner", "Dinner at night."],
      ["Then go to bed — I'm a ...... ! 🏆", "winner", "The song ends with I'm a winner!"],
      ["In the morning, I get up and have my ...... . 🥣", "breakfast", "Breakfast in the morning."],
      ["I go to ...... , I learn and play. 🏫", "school", "I go to school."]
    ],
    facts: [
      ["The song is called My Day Song.", true, "The page says so."],
      ["In the morning, I get up.", true, "The first line."],
      ["I drink from my cup at breakfast.", true, "The second line."],
      ["I go to school, I learn and play.", true, "The third line."],
      ["I have lunch in the middle of the day.", true, "The fourth line."],
      ["Night is when I have my dinner.", true, "The fifth line."],
      ["The song ends: Then go to bed — I'm a winner!", true, "The last line."],
      ["The song says I have dinner in the morning.", false, "Dinner is at night."],
      ["The page says: Act out the actions as you sing.", true, "Read the page."],
      ["\"school\" starts with S.", true, "s-c-h-o-o-l."],
      ["\"cup\" starts with C.", true, "c-u-p."],
      ["\"bed\" starts with B.", true, "b-e-d."]
    ],
    sections: [
      { icon: "🎵", h: "My Day Song — the words", html: "<p>In the morning, I get up,<br>Have my breakfast, drink from my cup.<br>I go to school, I learn and play,<br>Then have lunch in the middle of the day.<br>Night is when I have my dinner,<br>Then go to bed — I'm a winner!</p>" },
      { icon: "🙌", h: "Sing and clap", html: "<p>The page says: <b>Act out the actions as you sing!</b></p>" }
    ],
    terms: [{ t: "winner", d: "the one who wins" }, { t: "middle of the day", d: "noon" }, { t: "get up", d: "leave your bed in the morning" }]
  });
  unitLesson({
    id: "kg2-en-bm5", title: "Review: Colours and Meals", names: UBM,
    intro: "Use the right colour for each picture, and match the meal to the time. 🖍️",
    letters: ["R", "Y", "G"],
    vocab: [["red", "🔴"], ["yellow", "🟡"], ["green", "🟢"], ["sun", "☀️"], ["apple", "🍎"], ["grass", "🌿"], ["breakfast", "🥣"], ["lunch", "🍽️"], ["dinner", "🍲"], ["noon", "☀️"]],
    sentences: [
      ["The sun is ...... . ☀️", "yellow", "The sun is yellow."],
      ["The apple is ...... . 🍎", "red", "The apple is red."],
      ["The grass is ...... . 🌿", "green", "The grass is green."],
      ["We have breakfast in the ...... . 🌅", "morning", "Breakfast → morning."],
      ["We have lunch at ...... . ☀️", "noon", "Lunch → noon."],
      ["We have dinner at ...... . 🌙", "night", "Dinner → night."],
      ["The colour of the crayon for grass is ...... . 🟢", "green", "Grass is green."],
      ["The colour of the crayon for the apple is ...... . 🔴", "red", "An apple is red."]
    ],
    facts: [
      ["The page shows three crayons: red, yellow and green.", true, "Read the page."],
      ["The sun is yellow.", true, "Colour it yellow."],
      ["The apple is red.", true, "Colour it red."],
      ["The grass is green.", true, "Colour it green."],
      ["Breakfast is in the morning.", true, "Match breakfast to morning."],
      ["Lunch is at noon.", true, "Match lunch to noon."],
      ["Dinner is at night.", true, "Match dinner to night."],
      ["The grass is red.", false, "Grass is green."],
      ["The page has three meals to match.", true, "Breakfast, lunch, dinner."],
      ["\"red\" starts with R.", true, "r-e-d."],
      ["\"yellow\" starts with Y.", true, "y-e-l-l-o-w."],
      ["\"green\" starts with G.", true, "g-r-e-e-n."]
    ],
    sections: [
      { icon: "🖍️", h: "Use the right colour for each picture", html: "<p>Crayons on the page: <b style='color:#d32f2f'>red</b>, <b style='color:#c9a227'>yellow</b>, <b style='color:#2e7d32'>green</b>.<br>Pictures: the <b>sun</b>, an <b>apple</b>, the <b>grass</b>.</p>" },
      { icon: "🍽️", h: "Match the meal to the time", html: "<p><b>breakfast</b> → morning · <b>lunch</b> → noon · <b>dinner</b> → night</p>" }
    ],
    terms: [{ t: "meal", d: "breakfast, lunch or dinner" }, { t: "noon", d: "the middle of the day" }, { t: "match", d: "join the two that belong together" }]
  });


  // ===== KG2 English Term 1 – back matter, part 2 (book folios 108-112; PDF = folio + 4) =====
  unitLesson({
    id: "kg2-en-bm6", title: "Review: Beginning Letters", names: UBM,
    intro: "Circle the correct beginning letter for each picture. 🔤",
    letters: ["K", "J", "D", "M"],
    vocab: [["kite", "🪁"], ["juice", "🧃"], ["donkey", "🫏"], ["mug", "☕"], ["grass", "🌿"], ["orange", "🍊"], ["bed", "🛏️"], ["letter", "🔤"]],
    sentences: [
      ["\"......\" is for kite. 🪁", "k", "Kite starts with k."],
      ["\"......\" is for juice. 🧃", "j", "Juice starts with j."],
      ["\"......\" is for donkey. 🫏", "d", "Donkey starts with d."],
      ["\"......\" is for mug. ☕", "m", "Mug starts with m."],
      ["\"......\" is for grass. 🌿", "g", "Grass starts with g."],
      ["\"......\" is for orange. 🍊", "o", "Orange starts with o."],
      ["\"......\" is for bed. 🛏️", "b", "Bed starts with b."],
      ["We circle the correct beginning ...... . 🔤", "letter", "That is what the page asks."]
    ],
    facts: [
      ["kite starts with k.", true, "k-i-t-e."],
      ["juice starts with j.", true, "j-u-i-c-e."],
      ["donkey starts with d.", true, "d-o-n-k-e-y."],
      ["mug starts with m.", true, "m-u-g."],
      ["grass starts with g.", true, "g-r-a-s-s."],
      ["orange starts with o.", true, "o-r-a-n-g-e."],
      ["bed starts with b.", true, "b-e-d."],
      ["kite starts with j.", false, "It starts with k."],
      ["juice starts with d.", false, "It starts with j."],
      ["donkey starts with m.", false, "It starts with d."],
      ["The page has seven pictures.", true, "Count them: 7."],
      ["\"mug\" starts with g.", false, "It starts with m."]
    ],
    sections: [
      { icon: "🔤", h: "Circle the correct beginning letter", html: "<p>kite ( j – <b>k</b> )<br>juice ( d – <b>j</b> )<br>donkey ( m – <b>d</b> )<br>mug ( g – <b>m</b> )<br>grass ( f – <b>g</b> )<br>orange ( l – <b>o</b> )<br>bed ( <b>b</b> – f )</p>" }
    ],
    terms: [{ t: "beginning letter", d: "the first letter of a word" }, { t: "circle", d: "draw a ring around it" }]
  });
  unitLesson({
    id: "kg2-en-bm7", title: "Review: Match the Letter", names: UBM,
    intro: "Match each picture to its beginning letter, then circle the picture that matches the letter. 🔤",
    letters: ["F", "W", "L", "C"],
    vocab: [["watch", "⌚"], ["leaf", "🍃"], ["flag", "🇪🇬"], ["lamp", "💡"], ["camel", "🐪"], ["flower", "🌺"], ["rabbit", "🐰"], ["umbrella", "☂️"], ["bus", "🚌"], ["letter", "🔤"]],
    sentences: [
      ["The watch starts with ...... . ⌚", "w", "w-a-t-c-h."],
      ["The leaf starts with ...... . 🍃", "l", "l-e-a-f."],
      ["The flag starts with ...... . 🇪🇬", "f", "f-l-a-g."],
      ["c is for ...... . 🐪", "camel", "Camel starts with c."],
      ["r is for ...... . 🐰", "rabbit", "Rabbit starts with r."],
      ["u is for ...... . ☂️", "umbrella", "Umbrella starts with u."],
      ["The bus starts with ...... . 🚌", "b", "b-u-s."],
      ["The lamp starts with ...... . 💡", "l", "l-a-m-p."]
    ],
    facts: [
      ["The watch starts with w.", true, "w-a-t-c-h."],
      ["The leaf starts with l.", true, "l-e-a-f."],
      ["The flag starts with f.", true, "f-l-a-g."],
      ["camel starts with c.", true, "c-a-m-e-l."],
      ["rabbit starts with r.", true, "r-a-b-b-i-t."],
      ["umbrella starts with u.", true, "u-m-b-r-e-l-l-a."],
      ["The lamp starts with c.", false, "It starts with l."],
      ["The bus starts with u.", false, "It starts with b."],
      ["On the page, c matches the camel.", true, "Circle the camel."],
      ["On the page, r matches the rabbit.", true, "Circle the rabbit."],
      ["On the page, u matches the umbrella.", true, "Circle the umbrella."],
      ["The flower starts with r.", false, "It starts with f."]
    ],
    sections: [
      { icon: "🔗", h: "Match each picture to its beginning letter", html: "<p><b>watch</b> → w · <b>leaf</b> → l · <b>flag</b> → f</p>" },
      { icon: "⭕", h: "Circle the picture that matches the letter", html: "<p><b>c</b> — lamp or <b>camel</b><br><b>r</b> — flower or <b>rabbit</b><br><b>u</b> — <b>umbrella</b> or school bus</p>" }
    ],
    terms: [{ t: "beginning letter", d: "the first letter of a word" }, { t: "match", d: "join the two that belong together" }]
  });
  unitLesson({
    id: "kg2-en-bm8", title: "Review: Count and Circle", names: UBM,
    intro: "Count the stars and circle the correct number, then draw the circles. ⭐",
    letters: ["S", "C", "D"],
    vocab: [["star", "⭐"], ["circle", "⭕"], ["draw", "✏️"], ["count", "🔢"], ["three", "3️⃣"], ["one", "1️⃣"], ["five", "5️⃣"], ["two", "2️⃣"], ["four", "4️⃣"]],
    sentences: [
      ["There are ...... stars in the first group. ⭐", "three", "Count them: three."],
      ["There is ...... star in the middle. ⭐", "one", "Count it: one."],
      ["There are ...... stars in the last group. ⭐", "five", "Count them: five."],
      ["Draw ...... circles. ⭕", "two", "The page says: Draw 2 circles."],
      ["Draw ...... circles. ⭕", "four", "The page says: Draw 4 circles."],
      ["...... stars are more than one star.", "Three", "3 > 1."],
      ["Five stars are ...... than three stars.", "more", "5 > 3."],
      ["One star is ...... than five stars.", "fewer", "1 < 5."]
    ],
    facts: [
      ["The first group has three stars.", true, "Count them."],
      ["The middle group has one star.", true, "Count it."],
      ["The last group has five stars.", true, "Count them."],
      ["The page asks you to draw 2 circles.", true, "Read the page."],
      ["The page asks you to draw 4 circles.", true, "Read the page."],
      ["The first group has two stars.", false, "It has three."],
      ["The last group has four stars.", false, "It has five."],
      ["Five is more than three.", true, "5 > 3."],
      ["Three is fewer than five.", true, "3 < 5."],
      ["\"star\" starts with S.", true, "s-t-a-r."],
      ["\"circle\" starts with C.", true, "c-i-r-c-l-e."],
      ["\"draw\" starts with D.", true, "d-r-a-w."]
    ],
    sections: [
      { icon: "⭐", h: "Count and circle the correct number", html: "<p>Group 1: <b>3</b> stars ( 3 – 2 )<br>Group 2: <b>1</b> star ( 1 – 4 )<br>Group 3: <b>5</b> stars ( 5 – 2 )</p>" },
      { icon: "✏️", h: "Draw", html: "<p>Draw <b>2</b> circles.<br>Draw <b>4</b> circles.</p>" }
    ],
    terms: [{ t: "count", d: "say how many" }, { t: "more", d: "a bigger number" }, { t: "fewer", d: "a smaller number" }]
  });
  unitLesson({
    id: "kg2-en-bm9", title: "Review: Count and Match", names: UBM,
    intro: "Count the clouds and match them to the number, then colour 7 and 10 clouds. ☁️",
    letters: ["C", "T", "S"],
    vocab: [["cloud", "☁️"], ["six", "6️⃣"], ["seven", "7️⃣"], ["eight", "8️⃣"], ["nine", "9️⃣"], ["ten", "🔟"], ["colour", "🖍️"], ["match", "🔗"]],
    sentences: [
      ["The first group has ...... clouds. ☁️", "eight", "Count them: eight."],
      ["The second group has ...... clouds. ☁️", "ten", "Count them: ten."],
      ["The third group has ...... clouds. ☁️", "six", "Count them: six."],
      ["Colour ...... clouds. ☁️", "seven", "The page says: Color 7 clouds."],
      ["Colour ...... clouds. ☁️", "ten", "The page says: Color 10 clouds."],
      ["Ten is more than ...... .", "eight", "10 > 8."],
      ["Six is fewer than ...... .", "ten", "6 < 10."],
      ["There are ...... numbers to match: 10, 6 and 8.", "three", "Count them: three."]
    ],
    facts: [
      ["The first group has eight clouds.", true, "Count them."],
      ["The second group has ten clouds.", true, "Count them."],
      ["The third group has six clouds.", true, "Count them."],
      ["The page asks you to colour 7 clouds.", true, "Read the page."],
      ["The page asks you to colour 10 clouds.", true, "Read the page."],
      ["The numbers on the page are 10, 6 and 8.", true, "Read the page."],
      ["The first group has ten clouds.", false, "It has eight."],
      ["Ten is fewer than six.", false, "10 is more than 6."],
      ["Eight is more than six.", true, "8 > 6."],
      ["\"cloud\" starts with C.", true, "c-l-o-u-d."],
      ["\"ten\" starts with T.", true, "t-e-n."],
      ["\"six\" starts with S.", true, "s-i-x."]
    ],
    sections: [
      { icon: "☁️", h: "Count and match", html: "<p>Group 1: <b>8</b> clouds → 8<br>Group 2: <b>10</b> clouds → 10<br>Group 3: <b>6</b> clouds → 6</p>" },
      { icon: "🖍️", h: "Colour", html: "<p>Colour <b>7</b> clouds. Colour <b>10</b> clouds.</p>" }
    ],
    terms: [{ t: "match", d: "join the two that belong together" }, { t: "colour", d: "use your crayon" }, { t: "count", d: "say how many" }]
  });
  unitLesson({
    id: "kg2-en-bm10", title: "Review: Actions and Clothes", names: UBM,
    intro: "Look at the picture and circle the thumbs up or thumbs down, then match the clothes to the body. 👍",
    letters: ["S", "K", "J", "C"],
    vocab: [["kick", "🦵"], ["skip", "🪢"], ["jump", "🤸"], ["walk", "🚶"], ["sock", "🧦"], ["cap", "🧢"], ["foot", "🦶"], ["head", "🧑"], ["thumbs up", "👍"], ["thumbs down", "👎"]],
    sentences: [
      ["The boy can ...... the ball. 🦵", "kick", "He is kicking the ball."],
      ["The girl can ...... with a rope. 🪢", "skip", "She is skipping."],
      ["The boy is ...... with his teddy. 🚶", "walking", "He is walking, not jumping."],
      ["A ...... goes on your foot. 🧦", "sock", "A sock goes on the foot."],
      ["A ...... goes on your head. 🧢", "cap", "A cap goes on the head."],
      ["The page asks you to circle the ...... up or down. 👍", "thumbs", "Read the page."],
      ["The boy kicks the ...... . ⚽", "ball", "He kicks the ball."],
      ["The girl skips with a ...... . 🪢", "rope", "She skips with a rope."]
    ],
    facts: [
      ["The first picture shows a boy kicking the ball.", true, "So: thumbs up."],
      ["The second picture shows a girl skipping.", true, "So: thumbs up."],
      ["The third picture shows a boy walking with a teddy.", true, "The sentence says he can jump, but he is walking."],
      ["A sock goes on the foot.", true, "Match sock to foot."],
      ["A cap goes on the head.", true, "Match cap to head."],
      ["A sock goes on the head.", false, "A sock goes on the foot."],
      ["A cap goes on the foot.", false, "A cap goes on the head."],
      ["The girl in the second picture is skipping with a rope.", true, "Look at the page."],
      ["The first picture shows a boy sleeping.", false, "He is kicking the ball."],
      ["\"sock\" starts with S.", true, "s-o-c-k."],
      ["\"cap\" starts with C.", true, "c-a-p."],
      ["\"head\" starts with H.", true, "h-e-a-d."]
    ],
    sections: [
      { icon: "👍", h: "Look at the picture and circle", html: "<p>The boy can kick the ball. — 👍<br>The girl can skip. — 👍<br>The boy can jump. — the picture shows him walking with his teddy 👎</p>" },
      { icon: "🧦", h: "Match the clothing item to the body part", html: "<p><b>sock</b> → foot · <b>cap</b> → head</p>" }
    ],
    terms: [{ t: "thumbs up", d: "yes, that is right" }, { t: "thumbs down", d: "no, that is not right" }, { t: "body part", d: "head, foot, hand…" }]
  });


  // ===== KG2 English Term 2 – Unit 1: story, story questions, song, unit review (printed 24-27; PDF = printed + 4) =====
  const UT2 = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Mixed practice", "Big challenge"];
  unitLesson({
    id: "kg2-en-t2story1", title: "Term 2 Unit 1 Story: Hesham and Amina", names: UT2,
    intro: "Listen and talk about your favorite food. Read about Hesham and Amina. 🍌",
    letters: ["H", "A", "F"],
    vocab: [["fruits", "🍎"], ["banana", "🍌"], ["orange", "🍊"], ["vegetables", "🥕"], ["cucumber", "🥒"], ["carrot", "🥕"], ["healthy", "💪"], ["strong", "💪"], ["park", "🌳"], ["favorite", "⭐"]],
    sentences: [
      ["Hesham and Amina are ...... .", "friends", "They are friends."],
      ["They sit in the ...... and talk about food. 🌳", "park", "They sit in the park."],
      ["Amina likes ...... . She eats bananas every day. 🍎", "fruits", "Amina likes fruits."],
      ["Hesham likes oranges the ...... . ⭐", "most", "He likes oranges the most."],
      ["Hesham also likes ...... . 🥕", "vegetables", "He likes vegetables too."],
      ["His favorite vegetables are cucumbers and ...... . 🥕", "carrots", "Cucumbers and carrots."],
      ["Fruits and vegetables are ...... . 💪", "healthy", "They are healthy."],
      ["Healthy food makes us ...... . 💪", "strong", "It makes us strong."]
    ],
    facts: [
      ["Hesham and Amina are friends.", true, "The story says so."],
      ["They sit in the park and talk about food.", true, "The story says so."],
      ["Amina eats bananas every day.", true, "The story says so."],
      ["Hesham likes oranges the most.", true, "The story says so."],
      ["Hesham likes vegetables.", true, "The story says so."],
      ["Hesham's favorite vegetables are cucumbers and carrots.", true, "The story says so."],
      ["Fruits and vegetables are healthy.", true, "They make us strong."],
      ["Hesham does not like fruits.", false, "He likes fruits too."],
      ["Amina likes meat the most.", false, "Amina likes fruits."],
      ["Cucumbers and carrots are fruits.", false, "They are vegetables."],
      ["\"banana\" starts with B.", true, "b-a-n-a-n-a."],
      ["\"healthy\" starts with H.", true, "h-e-a-l-t-h-y."]
    ],
    sections: [
      { icon: "📖", h: "The story — read it out loud", html: "<p><b>Hesham and Amina are friends.</b><br>One day, they sit in the park and talk about food.<br>Amina likes fruits. She eats bananas every day.<br>Hesham likes fruits, too. He likes oranges the most.<br>Hesham also likes vegetables. His favorite ones are cucumbers and carrots.<br>The two friends agree: fruits and vegetables are healthy as they make us strong.</p>" },
      { icon: "👂", h: "Listen and talk", html: "<p>The page says: <b>Listen and talk about your favorite food.</b></p>" }
    ],
    terms: [{ t: "fruits", d: "banana, orange, apple" }, { t: "vegetables", d: "carrot, cucumber" }, { t: "healthy", d: "good for your body" }]
  });
  unitLesson({
    id: "kg2-en-t2ask1", title: "Term 2 Unit 1 Story Questions", names: UT2,
    intro: "Think back to the story of Hesham and Amina. Put a tick or a cross. ✅",
    letters: ["A", "H", "C"],
    vocab: [["fruits", "🍎"], ["oranges", "🍊"], ["bananas", "🍌"], ["cucumbers", "🥒"], ["carrots", "🥕"], ["vegetables", "🥗"], ["healthy", "💪"], ["tick", "✅"], ["cross", "❌"]],
    sentences: [
      ["Amina likes ...... . 🍎", "fruits", "Amina likes fruits."],
      ["Hesham likes ...... the most. 🍊", "oranges", "He likes oranges the most."],
      ["Amina eats ...... every day. 🍌", "bananas", "She eats bananas every day."],
      ["Cucumbers and carrots are ...... . 🥗", "vegetables", "They are vegetables."],
      ["Fruits and vegetables are ...... . 💪", "healthy", "They make us strong."],
      ["Hesham likes fruits, ...... .", "too", "Hesham likes fruits, too."],
      ["Amina and Hesham are ...... .", "friends", "They are friends."],
      ["A ...... means yes, it is right. ✅", "tick", "A tick is ✓."]
    ],
    facts: [
      ["Amina likes fruits.", true, "Tick it."],
      ["Hesham doesn't like oranges.", false, "He likes oranges the most."],
      ["Cucumbers and carrots are fruits.", false, "They are vegetables."],
      ["Fruits and vegetables are healthy.", true, "Tick it."],
      ["Hesham likes vegetables.", true, "The story says so."],
      ["Amina eats bananas every day.", true, "The story says so."],
      ["Amina does not like fruits.", false, "She likes fruits."],
      ["Hesham likes oranges the most.", true, "The story says so."],
      ["Carrots are vegetables.", true, "Yes."],
      ["Bananas are vegetables.", false, "Bananas are fruits."],
      ["\"oranges\" starts with O.", true, "o-r-a-n-g-e-s."],
      ["\"cucumber\" starts with C.", true, "c-u-c-u-m-b-e-r."]
    ],
    sections: [
      { icon: "1️⃣", h: "1- Amina likes fruits.", html: "<p>( ✅ )</p>" },
      { icon: "2️⃣", h: "2- Hesham doesn't like oranges.", html: "<p>( ❌ ) — he likes oranges the most.</p>" },
      { icon: "3️⃣", h: "3- Cucumbers and carrots are fruits.", html: "<p>( ❌ ) — they are vegetables.</p>" },
      { icon: "4️⃣", h: "4- Fruits and vegetables are healthy.", html: "<p>( ✅ )</p>" }
    ],
    terms: [{ t: "tick", d: "✓ means yes" }, { t: "cross", d: "✗ means no" }, { t: "story", d: "what we read and listen to" }]
  });
  unitLesson({
    id: "kg2-en-t2song1", title: "Term 2 Unit 1 Song: Food Song", names: UT2,
    intro: "Sing the Food Song. When you hear a food word, clap your hands! 🎵",
    letters: ["B", "C", "H"],
    vocab: [["banana", "🍌"], ["orange", "🍊"], ["carrot", "🥕"], ["cucumber", "🥒"], ["chicken", "🍗"], ["meat", "🥩"], ["sweet", "🍯"], ["strong", "💪"], ["healthy", "🥗"], ["clap", "👏"]],
    sentences: [
      ["Banana, orange — fruits are ...... ! 🍌", "sweet", "Fruits are sweet."],
      ["Carrot, cucumber — vegetables I ...... ! 🥕", "eat", "Vegetables I eat."],
      ["Chicken and meat — make me ...... ! 💪", "strong", "Chicken and meat make me strong."],
      ["Healthy food all day ...... ! 🥗", "long", "Healthy food all day long."],
      ["When you hear a food word, ...... your hands. 👏", "clap", "Clap your hands."],
      ["...... and orange are fruits. 🍌", "Banana", "Banana and orange."],
      ["Chicken and ...... make me strong. 🥩", "meat", "Chicken and meat."],
      ["Carrot and ...... are vegetables. 🥒", "cucumber", "Carrot and cucumber."]
    ],
    facts: [
      ["The song says fruits are sweet.", true, "The first line."],
      ["The song says carrot and cucumber are vegetables I eat.", true, "The second line."],
      ["The song says chicken and meat make me strong.", true, "The third line."],
      ["The song says healthy food all day long.", true, "The last line."],
      ["The page says: when you hear a food word, clap your hands.", true, "Read the page."],
      ["Banana is a fruit.", true, "Yes."],
      ["Cucumber is a fruit.", false, "It is a vegetable."],
      ["Chicken is in the song.", true, "Line three."],
      ["The song says fruits are salty.", false, "It says sweet."],
      ["\"banana\" starts with B.", true, "b-a-n-a-n-a."],
      ["\"carrot\" starts with C.", true, "c-a-r-r-o-t."],
      ["\"meat\" starts with M.", true, "m-e-a-t."]
    ],
    sections: [
      { icon: "🎵", h: "Food Song — the words", html: "<p>\"Banana, orange — fruits are sweet!<br>Carrot, cucumber — vegetables I eat!<br>Chicken and meat — Make me strong!<br>Healthy food all day long!\"</p>" },
      { icon: "👏", h: "Sing and clap", html: "<p>The page says: <b>When you hear a food word, clap your hands.</b></p>" }
    ],
    terms: [{ t: "sweet", d: "like sugar" }, { t: "strong", d: "with a lot of power" }, { t: "clap", d: "hit your hands together" }]
  });
  unitLesson({
    id: "kg2-en-t2rev1", title: "Term 2 Unit 1 Review", names: UT2,
    intro: "Unit 1 review: circle the correct letter and trace, match the food to the right plate, and count. ✏️",
    letters: ["A", "T", "H"],
    vocab: [["tooth", "🦷"], ["teeth", "🦷"], ["apricot", "🍑"], ["hippo", "🦛"], ["fruits", "🍎"], ["vegetables", "🥗"], ["cucumber", "🥒"], ["orange", "🍊"], ["star", "⭐"], ["circle", "⭕"]],
    sentences: [
      ["The tooth starts with ...... . 🦷", "T", "T-t-tooth."],
      ["The apricot starts with ...... . 🍑", "A", "A-a-apricot."],
      ["The hippo starts with ...... . 🦛", "H", "H-h-hippo."],
      ["Cucumbers go on the ...... plate. 🥒", "vegetables", "Cucumbers are vegetables."],
      ["The orange goes on the ...... plate. 🍊", "fruits", "An orange is a fruit."],
      ["There are ...... stars. ⭐", "eleven", "Count them: 11."],
      ["There are ...... circles. ⭕", "twelve", "Count them: 12."],
      ["We circle the correct ...... , then trace it. ✏️", "letter", "Read the page."]
    ],
    facts: [
      ["The tooth starts with T.", true, "t-o-o-t-h."],
      ["The apricot starts with A.", true, "a-p-r-i-c-o-t."],
      ["The hippo starts with H.", true, "h-i-p-p-o."],
      ["Cucumbers are vegetables.", true, "Vegetables plate."],
      ["An orange is a fruit.", true, "Fruits plate."],
      ["The page has eleven stars.", true, "Count them: 11."],
      ["The page has twelve circles.", true, "Count them: 12."],
      ["The tooth starts with H.", false, "It starts with T."],
      ["The hippo starts with A.", false, "It starts with H."],
      ["Twelve is more than eleven.", true, "12 > 11."],
      ["\"tooth\" starts with T.", true, "t-o-o-t-h."],
      ["\"apricot\" starts with A.", true, "a-p-r-i-c-o-t."]
    ],
    sections: [
      { icon: "✏️", h: "Circle the correct letter, then trace", html: "<p>tooth → <b>Tt</b> ( Aa – Tt )<br>apricot → <b>Aa</b> ( Hh – Aa )<br>hippo → <b>Hh</b> ( Hh – Tt )</p>" },
      { icon: "🍽️", h: "Match the food to the right plate", html: "<p>cucumbers → <b>vegetables</b><br>orange → <b>fruits</b></p>" },
      { icon: "🔢", h: "Count and circle the correct number", html: "<p>Stars: <b>11</b> ( 11 – 12 )<br>Circles: <b>12</b> ( 11 – 12 )</p>" }
    ],
    terms: [{ t: "trace", d: "go over the dotted line" }, { t: "match", d: "join the two that belong together" }, { t: "count", d: "say how many" }]
  });


  // ===== KG2 English Term 1 – front matter (book folios 1-4; PDF = folio + 4) =====
  const UFM = ["Words", "Sentences", "True or false?", "Letters", "First sound", "Find the picture", "Missing letter", "ABC order", "Mixed practice", "Big challenge"];
  unitLesson({
    id: "kg2-en-fm1", title: "Remember With Me!", names: UFM,
    intro: "Trace the lines and the shapes: square, circle, triangle and heart. ✏️",
    letters: ["S", "C", "T"],
    vocab: [["square", "🟦"], ["circle", "⭕"], ["triangle", "🔺"], ["heart", "❤️"], ["line", "➖"], ["dot", "⚫"], ["trace", "✏️"], ["bee", "🐝"], ["tiger", "🐯"]],
    sentences: [
      ["This shape is a ...... . 🟦", "square", "A square has four sides."],
      ["This shape is a ...... . ⭕", "circle", "A circle is round."],
      ["This shape is a ...... . 🔺", "triangle", "A triangle has three sides."],
      ["This shape is a ...... . ❤️", "heart", "It looks like a heart."],
      ["Start from the ...... . ⚫", "dot", "The page says: start from the dot."],
      ["We ...... the lines with our pencil. ✏️", "trace", "Go over the dotted line."],
      ["The bee flies on the ...... line. 🐝", "wavy", "The first line is wavy."],
      ["The tiger walks on the ...... line. 🐯", "zigzag", "The second line is zigzag."]
    ],
    facts: [
      ["A square has four sides.", true, "Count them: four."],
      ["A circle is round.", true, "It has no corners."],
      ["A triangle has three sides.", true, "Count them: three."],
      ["A heart is a shape on the page.", true, "The fourth shape."],
      ["The page says: start from the dot.", true, "Read the page."],
      ["A square is round.", false, "A circle is round."],
      ["A triangle has four sides.", false, "It has three."],
      ["There are four shapes to trace.", true, "Square, circle, triangle, heart."],
      ["\"square\" starts with S.", true, "s-q-u-a-r-e."],
      ["\"circle\" starts with C.", true, "c-i-r-c-l-e."],
      ["\"triangle\" starts with T.", true, "t-r-i-a-n-g-l-e."],
      ["\"heart\" starts with H.", true, "h-e-a-r-t."]
    ],
    sections: [
      { icon: "✏️", h: "Trace the following lines: Start from the dot.", html: "<p>A <b>wavy</b> line with a bee 🐝, then a <b>zigzag</b> line with a tiger 🐯.</p>" },
      { icon: "🔷", h: "Trace the following shapes: Start from the dot.", html: "<p><b>square</b> · <b>circle</b> · <b>triangle</b> · <b>heart</b></p>" }
    ],
    terms: [{ t: "trace", d: "go over the dotted line" }, { t: "shape", d: "square, circle, triangle, heart" }, { t: "dot", d: "the small round mark where you start" }]
  });
  unitLesson({
    id: "kg2-en-fm2", title: "Greetings", names: UFM,
    intro: "Listen, repeat, and act out the greetings. 👋",
    letters: ["H", "G", "N"],
    vocab: [["hello", "👋"], ["good morning", "🌅"], ["goodbye", "👋"], ["name", "📛"], ["boy", "👦"], ["girl", "👧"], ["friends", "🧒🧒"], ["Nour", "🙋"], ["school", "🏫"]],
    sentences: [
      ["...... ! 👋", "Hello", "We say hello."],
      ["Good ...... ! 🌅", "morning", "Good morning!"],
      ["What is your ...... ? 📛", "name", "What is your name?"],
      ["My ...... is Nour.", "name", "My name is Nour."],
      ["I'm a ...... . 👦", "boy", "I'm a boy."],
      ["I'm a ...... . 👧", "girl", "I'm a girl."],
      ["We are ...... . 🧒🧒", "friends", "We are friends."],
      ["...... ! 👋", "Goodbye", "We say goodbye when we leave."]
    ],
    facts: [
      ["We say hello when we meet someone.", true, "The first picture."],
      ["Good morning is a greeting.", true, "The first picture."],
      ["The page asks: What is your name?", true, "Read the page."],
      ["The child in the picture says: My name is Nour.", true, "Read the page."],
      ["I'm a boy. / I'm a girl.", true, "Both are on the page."],
      ["We are friends.", true, "The fourth picture."],
      ["We say goodbye when we leave.", true, "The last picture."],
      ["We say goodbye when we meet someone.", false, "We say hello."],
      ["The page has five pictures.", true, "Count them: 5."],
      ["\"hello\" starts with H.", true, "h-e-l-l-o."],
      ["\"goodbye\" starts with G.", true, "g-o-o-d-b-y-e."],
      ["\"Nour\" starts with N.", true, "N-o-u-r."]
    ],
    sections: [
      { icon: "👋", h: "Listen, repeat, and act out", html: "<p><b>Hello.</b> / <b>Good morning.</b><br><b>What is your name?</b> / <b>My name is Nour.</b><br><b>I'm a boy.</b> / <b>I'm a girl.</b><br><b>We are friends.</b><br><b>Goodbye.</b></p>" }
    ],
    terms: [{ t: "greeting", d: "words we say when we meet" }, { t: "name", d: "what people call you" }, { t: "goodbye", d: "what we say when we leave" }]
  });
  unitLesson({
    id: "kg2-en-fm3", title: "My School, My Classroom", names: UFM,
    intro: "Point, say, then colour: school, classroom, board, desk, teacher, chair. 🏫",
    letters: ["S", "C", "B"],
    vocab: [["school", "🏫"], ["classroom", "🚪"], ["board", "📋"], ["desk", "🪑"], ["chair", "🪑"], ["teacher", "🧑‍🏫"], ["pupils", "🧒"], ["door", "🚪"], ["window", "🪟"]],
    sentences: [
      ["This is my ...... . 🏫", "school", "The big building."],
      ["This is my ...... . 🚪", "classroom", "The room where we learn."],
      ["The ...... is on the wall. 📋", "board", "We write on the board."],
      ["I sit at my ...... . 🪑", "desk", "My desk is for writing."],
      ["I sit on my ...... . 🪑", "chair", "The chair is for sitting."],
      ["The ...... helps us learn. 🧑‍🏫", "teacher", "The teacher teaches."],
      ["We ...... the picture. 🖍️", "colour", "The page says: point, say, then colour."],
      ["We ...... at the board. 👀", "look", "Look at the board."]
    ],
    facts: [
      ["We learn in the classroom.", true, "The page shows it."],
      ["The teacher is in the classroom.", true, "The page shows her."],
      ["We write on the board.", true, "Yes."],
      ["A chair is for sitting.", true, "Yes."],
      ["A desk is for sitting on.", false, "A chair is for sitting; a desk is for working."],
      ["The page says: point, say, then colour.", true, "Read the page."],
      ["The classroom has pupils in it.", true, "The picture shows pupils."],
      ["\"school\" starts with S.", true, "s-c-h-o-o-l."],
      ["\"classroom\" starts with C.", true, "c-l-a-s-s-r-o-o-m."],
      ["\"board\" starts with B.", true, "b-o-a-r-d."],
      ["\"teacher\" starts with T.", true, "t-e-a-c-h-e-r."],
      ["\"chair\" starts with C.", true, "c-h-a-i-r."]
    ],
    sections: [
      { icon: "🏫", h: "Point, say, then color", html: "<p><b>school</b> — the building.<br><b>classroom</b>, <b>board</b>, <b>desk</b>, <b>teacher</b>, <b>chair</b> — inside it.</p>" }
    ],
    terms: [{ t: "classroom", d: "the room where we learn" }, { t: "board", d: "where the teacher writes" }, { t: "desk", d: "the table you write on" }]
  });
  unitLesson({
    id: "kg2-en-fm4", title: "My School Bag!", names: UFM,
    intro: "Match the objects that belong in your school bag. 🎒",
    letters: ["C", "E", "P"],
    vocab: [["crayons", "🖍️"], ["eraser", "🧽"], ["pencil", "✏️"], ["books", "📚"], ["bag", "🎒"], ["dog", "🐶"], ["tree", "🌳"], ["school bag", "🎒"], ["match", "🔗"]],
    sentences: [
      ["...... go in my school bag. 🖍️", "Crayons", "Crayons belong in the bag."],
      ["An ...... goes in my school bag. 🧽", "eraser", "An eraser belongs in the bag."],
      ["A ...... goes in my school bag. ✏️", "pencil", "A pencil belongs in the bag."],
      ["My ...... go in my school bag. 📚", "books", "Books belong in the bag."],
      ["A ...... does not go in my school bag. 🐶", "dog", "A dog stays at home."],
      ["A ...... does not go in my school bag. 🌳", "tree", "A tree stays outside."],
      ["We ...... the objects to the bag. 🔗", "match", "The page says: match."],
      ["This is my ...... . 🎒", "school bag", "We carry our things in it."]
    ],
    facts: [
      ["Crayons belong in the school bag.", true, "Match them."],
      ["An eraser belongs in the school bag.", true, "Match it."],
      ["A pencil belongs in the school bag.", true, "Match it."],
      ["Books belong in the school bag.", true, "Match them."],
      ["A dog belongs in the school bag.", false, "A dog is not for school."],
      ["A tree belongs in the school bag.", false, "A tree stays outside."],
      ["The page says: match the objects that belong in your school bag.", true, "Read the page."],
      ["There are six pictures to match.", true, "Crayons, eraser, dog, pencil, tree, books."],
      ["\"crayons\" starts with C.", true, "c-r-a-y-o-n-s."],
      ["\"eraser\" starts with E.", true, "e-r-a-s-e-r."],
      ["\"pencil\" starts with P.", true, "p-e-n-c-i-l."],
      ["\"books\" starts with B.", true, "b-o-o-k-s."]
    ],
    sections: [
      { icon: "🎒", h: "Match the objects that belong in your school bag", html: "<p>In the bag: <b>crayons</b>, <b>eraser</b>, <b>pencil</b>, <b>books</b>.<br>Not in the bag: <b>dog</b>, <b>tree</b>.</p>" }
    ],
    terms: [{ t: "school bag", d: "the bag we carry to school" }, { t: "belong", d: "it goes here" }, { t: "match", d: "join the two that belong together" }]
  });


  unitLesson({
    id: "kg2-en-fm5", title: "My Family", names: UFM,
    intro: "Listen, point, and circle the picture: Who's this? 👨‍👩‍👧",
    letters: ["F", "S", "M"],
    vocab: [["family", "👨‍👩‍👧"], ["sister", "👧"], ["father", "👨"], ["mother", "👩"], ["grandfather", "👴"], ["grandmother", "👵"], ["brother", "👦"], ["this", "👉"], ["who", "❓"]],
    sentences: [
      ["Who's this? This is my ...... . 👧", "sister", "She is my sister."],
      ["Who's this? This is my ...... . 👨", "father", "He is my father."],
      ["Who's this? This is my ...... . 👩", "mother", "She is my mother."],
      ["Who's this? This is my ...... . 👴", "grandfather", "He is my grandfather."],
      ["This is my ...... . 👵", "grandmother", "She is my grandmother."],
      ["...... is this? 👉", "Who", "We ask: Who's this?"],
      ["...... is my mother. 👩", "This", "This is my mother."],
      ["I love my ...... . 👨‍👩‍👧", "family", "We love our family."]
    ],
    facts: [
      ["The page says: Listen, point, and circle the picture.", true, "Read the page."],
      ["This is my sister.", true, "Picture 1."],
      ["This is my father.", true, "Picture 2."],
      ["This is my mother.", true, "Picture 3."],
      ["This is my grandfather.", true, "Picture 4."],
      ["My mother is a man.", false, "A mother is a woman."],
      ["My grandfather is old.", true, "He is the oldest in the picture."],
      ["A family has people in it.", true, "Yes."],
      ["\"father\" starts with F.", true, "f-a-t-h-e-r."],
      ["\"sister\" starts with S.", true, "s-i-s-t-e-r."],
      ["\"mother\" starts with M.", true, "m-o-t-h-e-r."],
      ["\"grandfather\" starts with G.", true, "g-r-a-n-d-f-a-t-h-e-r."]
    ],
    sections: [
      { icon: "👨‍👩‍👧", h: "Listen, point, and circle the picture", html: "<p>1- Who's this? <b>This is my sister.</b><br>2- Who's this? <b>This is my father.</b><br>3- Who's this? <b>This is my mother.</b><br>4- Who's this? <b>This is my grandfather.</b></p>" }
    ],
    terms: [{ t: "family", d: "mother, father, sister, brother" }, { t: "sister", d: "a girl in your family" }, { t: "grandfather", d: "your father's or mother's father" }]
  });
  unitLesson({
    id: "kg2-en-fm6", title: "My Body Parts", names: UFM,
    intro: "Listen, point, and repeat: I have 1 head, 2 eyes, 1 mouth, 2 arms, 2 hands. These are my feet. 🧒",
    letters: ["H", "E", "M"],
    vocab: [["head", "🧠"], ["eyes", "👀"], ["mouth", "👄"], ["arms", "💪"], ["hands", "🤲"], ["feet", "🦶"], ["nose", "👃"], ["ears", "👂"], ["body", "🧒"]],
    sentences: [
      ["I have 1 ...... . 🧠", "head", "One head."],
      ["I have 2 ...... . 👀", "eyes", "Two eyes."],
      ["I have 1 ...... . 👄", "mouth", "One mouth."],
      ["I have 2 ...... . 💪", "arms", "Two arms."],
      ["I have 2 ...... . 🤲", "hands", "Two hands."],
      ["These are my ...... . 🦶", "feet", "Two feet."],
      ["I have one ...... . 👃", "nose", "One nose."],
      ["I have two ...... . 👂", "ears", "Two ears."]
    ],
    facts: [
      ["I have 1 head.", true, "The book says so."],
      ["I have 2 eyes.", true, "The book says so."],
      ["I have 1 mouth.", true, "The book says so."],
      ["I have 2 arms.", true, "The book says so."],
      ["I have 2 hands.", true, "The book says so."],
      ["These are my feet.", true, "The last picture."],
      ["I have 3 eyes.", false, "I have 2 eyes."],
      ["I have 2 mouths.", false, "I have 1 mouth."],
      ["The page says: listen, point, and repeat.", true, "Read the page."],
      ["\"head\" starts with H.", true, "h-e-a-d."],
      ["\"eyes\" starts with E.", true, "e-y-e-s."],
      ["\"mouth\" starts with M.", true, "m-o-u-t-h."]
    ],
    sections: [
      { icon: "🧒", h: "Listen, point, and repeat", html: "<p>I have <b>1 head</b>.<br>I have <b>2 eyes</b>.<br>I have <b>1 mouth</b>.<br>I have <b>2 arms</b>.<br>I have <b>2 hands</b>.<br><b>These are my feet.</b></p>" }
    ],
    terms: [{ t: "head", d: "the top part of the body" }, { t: "arms", d: "two of them, they help you hold" }, { t: "feet", d: "two of them, you stand on them" }]
  });
  const UNUM = ["Numbers 1-2", "Numbers 3-5", "Numbers 6-8", "Numbers 9-10", "Count and say", "How many?", "Which is more?", "Number words", "Count the pictures", "Big challenge"];
  unitLesson({
    id: "kg2-en-num1", title: "Numbers 1-10: Numbers Are Fun!", names: UNUM,
    intro: "Look, count, and say. Point, count, then trace the numbers 1 to 10. 🔢",
    letters: ["O", "T", "F"],
    vocab: [["one", "1️⃣"], ["two", "2️⃣"], ["three", "3️⃣"], ["four", "4️⃣"], ["five", "5️⃣"], ["six", "6️⃣"], ["seven", "7️⃣"], ["eight", "8️⃣"], ["nine", "9️⃣"], ["ten", "🔟"]],
    sentences: [
      ["I can see ...... kite. 🪁", "1", "The page shows 1 kite."],
      ["I can see ...... glasses of juice. 🥤🥤", "2", "The page shows 2 glasses."],
      ["I can see ...... ball. ⚽", "1", "The page shows 1 ball."],
      ["I can see ...... kites. 🪁🪁", "2", "The page shows 2 kites."],
      ["Point, count, then ...... the number. ✏️", "trace", "The page says: point, count, then trace."],
      ["Follow the arrows, make the ...... ! 🔢", "numbers", "Start at the dot and follow the arrows."],
      ["Numbers are ...... ! 🔢", "fun", "The page is called Numbers Are Fun!"],
      ["Look, ...... , and say. 👀", "count", "Look, count, and say."]
    ],
    facts: [
      ["The page says: look, count, and say.", true, "Read the page."],
      ["The page shows 1 kite.", true, "The first picture."],
      ["The page shows 2 glasses of juice.", true, "The second picture."],
      ["The page shows 2 kites.", true, "The second picture."],
      ["The page says: point, count, then trace.", true, "Read the page."],
      ["We start at the dot and follow the arrows.", true, "Read the page."],
      ["3 comes after 2.", true, "Count: 1, 2, 3."],
      ["5 comes before 4.", false, "4 comes before 5."],
      ["Ten is more than one.", true, "Yes."],
      ["The number after 9 is 10.", true, "Count: 9, 10."],
      ["\"one\" starts with O.", true, "o-n-e."],
      ["\"two\" starts with T.", true, "t-w-o."],
      ["\"four\" starts with F.", true, "f-o-u-r."]
    ],
    sections: [
      { icon: "🔢", h: "Numbers Are Fun! — look, count, and say", html: "<p><b>1</b> ball · <b>1</b> kite<br><b>2</b> balls · <b>2</b> kites<br>Then trace <b>1</b> and <b>2</b>: point, count, then trace.</p>" },
      { icon: "✏️", h: "Follow the Arrows, Make the Numbers!", html: "<p>Listen to your teacher, start at the dot, and use your finger to follow the arrows.</p>" }
    ],
    terms: [{ t: "count", d: "say the numbers one by one" }, { t: "trace", d: "go over the dotted number" }, { t: "how many", d: "the question we ask to count" }]
  });


  unitLesson({
    id: "kg2-en-u1story", title: "Let's Learn With a Story! (Unit 1)", names: UFM,
    intro: "Listen and act out the dialog with a friend: Jad and his friend play together. 🪁",
    letters: ["J", "K", "L"],
    vocab: [["Jad", "👦"], ["jump", "🦘"], ["run", "🏃"], ["skip", "🪢"], ["walk", "🚶"], ["kick", "⚽"], ["throw", "🤾"], ["catch", "🤲"], ["play", "🎈"], ["friends", "🧒🧒"]],
    sentences: [
      ["Look, ...... ! I can jump! 👦", "Jad", "The girl calls her friend Jad."],
      ["Wow! I can ...... ! 🏃", "run", "Picture 1."],
      ["Okay! Now let's ...... ! 🪢", "skip", "Picture 2."],
      ["Let's ...... together. 🚶", "walk", "Picture 2."],
      ["Look! I can ...... the ball. ⚽", "kick", "Picture 3."],
      ["Nice! I can ...... the ball. 🤾", "throw", "Picture 3."],
      ["...... it! 🤲", "Catch", "Picture 4."],
      ["I can ...... ! 🤲", "catch", "Picture 4."],
      ["Yay! I ...... with my friends! 🎈", "play", "Picture 5."],
      ["Me too! I love to ...... ! 🎈", "play", "Picture 5."]
    ],
    facts: [
      ["The girl says: Look, Jad! I can jump!", true, "Picture 1."],
      ["Jad says: Wow! I can run!", true, "Picture 1."],
      ["They skip together.", true, "Picture 2."],
      ["They walk together.", true, "Picture 2."],
      ["The girl can kick the ball.", true, "Picture 3."],
      ["Jad can throw the ball.", true, "Picture 3."],
      ["Jad can catch the ball.", true, "Picture 4."],
      ["The girl says: Yay! I play with my friends!", true, "Picture 5."],
      ["Jad says: I love to play!", true, "Picture 5."],
      ["The page says: listen and act out the dialog with a friend.", true, "Read the page."],
      ["The story has five pictures.", true, "Count them: 1 to 5."],
      ["\"Jad\" starts with J.", true, "J-a-d."]
    ],
    sections: [
      { icon: "📖", h: "Let's Learn With a Story! — listen and act out the dialog with a friend", html: "<p>1 — <b>Look, Jad! I can jump!</b> / <b>Wow! I can run!</b><br>2 — <b>Okay! Now let's skip!</b> / <b>Let's walk together.</b><br>3 — <b>Look! I can kick the ball.</b> / <b>Nice! I can throw the ball.</b><br>4 — <b>Catch it!</b> / <b>I can catch!</b><br>5 — <b>Yay! I play with my friends!</b> / <b>Me too! I love to play!</b></p>" },
      { icon: "🎵", h: "Sing and Chant with Me! — Action Verbs Song (page 29)", html: "<p>Act out the verbs as you sing!<br><b>I can walk, I can run,<br>I can jump and skip for fun!<br>I can kick, I can play,<br>I can throw and catch all day!</b></p>" }
    ],
    terms: [{ t: "dialog", d: "two people talking" }, { t: "act out", d: "show it with your body" }, { t: "together", d: "with each other" }]
  });
  unitLesson({
    id: "kg2-en-manners1", title: "Lesson 3: Listen, Learn, and Sing! (Manners)", names: UFM,
    intro: "When we play together, we should take turns, say nice words, and play safely. 🌟",
    letters: ["T", "S", "N"],
    vocab: [["take turns", "🔄"], ["nice words", "💬"], ["play safely", "🛡️"], ["good job", "👍"], ["thank you", "🙏"], ["kind", "💛"], ["fair", "⚖️"], ["care", "🤗"], ["manners", "🌟"], ["friend", "🧒"]],
    sentences: [
      ["When we play together, we should take ...... . 🔄", "turns", "Take turns."],
      ["When we play together, we should say ...... words. 💬", "nice", "Say nice words."],
      ["When we play together, we should play ...... . 🛡️", "safely", "Play safely."],
      ["Good ...... ! 👍", "job", "We say: Good job!"],
      ["...... you. 🙏", "Thank", "We say: Thank you."],
      ["When I play, I'm kind and ...... . ⚖️", "fair", "The song says: kind and fair."],
      ["I take turns and show I ...... . 🤗", "care", "The song says: show I care."],
      ["I can play and have some ...... . 🎈", "fun", "The song says: have some fun."],
      ["Did you wait for your ...... ? 🔄", "turn", "The page asks this."],
      ["Did you say ...... words? 💬", "kind", "The page asks this."]
    ],
    facts: [
      ["When we play together, we should take turns.", true, "The book says so."],
      ["When we play together, we should say nice words.", true, "The book says so."],
      ["When we play together, we should play safely.", true, "The book says so."],
      ["The page says: Good job. / Thank you.", true, "Read the page."],
      ["The song says: I can jump, I can run.", true, "Read the song."],
      ["The song says: I'm kind and fair.", true, "Read the song."],
      ["The song says: I take turns and show I care.", true, "Read the song."],
      ["The page asks: Did you wait for your turn?", true, "Read the page."],
      ["The page asks: Did you play safely?", true, "Read the page."],
      ["The page asks: Did you say kind words?", true, "Read the page."],
      ["If you coloured all 3 smiley faces, you deserve the Manners Medal.", true, "Read the page."],
      ["Pushing a friend is playing safely.", false, "That is not safe."],
      ["Taking a toy from a friend is taking turns.", false, "Taking turns means waiting."]
    ],
    sections: [
      { icon: "🌟", h: "Lesson 3: Listen, Learn, and Sing! — listen, repeat, and discuss", html: "<p><b>When we play together, we should take turns.</b> (Good job. / Thank you.)<br><b>When we play together, we should say nice words.</b><br><b>When we play together, we should play safely.</b></p><p>Song: <b>I can jump, I can run, I can play and have some fun. When I play, I'm kind and fair, I take turns and show I care.</b></p>" },
      { icon: "😊", h: "It's Practice Time! (page 26)", html: "<p>Circle the smiley face for the good actions. Colour the smiley faces if you did the following: <b>Did you wait for your turn? · Did you play safely? · Did you say kind words?</b></p><p>If you coloured all 3 smiley faces, you deserve the <b>Manners Medal</b> — colour it.</p><p>Discuss with your teacher: <b>What did you do to be a good friend today?</b></p>" }
    ],
    terms: [{ t: "take turns", d: "I go, then you go" }, { t: "safely", d: "so nobody gets hurt" }, { t: "manners", d: "the kind way we behave" }]
  });
  const UNUM2 = ["Numbers 3-5", "Numbers 6-8", "Numbers 9-10", "Count and circle", "Colour the number", "Count and match", "Which is more?", "Number words", "Count the pictures", "Big challenge"];
  unitLesson({
    id: "kg2-en-num2", title: "Numbers 3-10: Numbers Are Fun!", names: UNUM2,
    intro: "Count then circle the number. Colour only 3 mugs, only 4 mugs. Point, count, and match. 🔢",
    letters: ["T", "F", "N"],
    vocab: [["three", "3️⃣"], ["four", "4️⃣"], ["five", "5️⃣"], ["six", "6️⃣"], ["seven", "7️⃣"], ["eight", "8️⃣"], ["nine", "9️⃣"], ["ten", "🔟"], ["shirts", "👕"], ["shorts", "🩳"], ["caps", "🧢"], ["mugs", "☕"], ["camel", "🐪"], ["cats", "🐱"]],
    sentences: [
      ["I can see ...... t-shirts. 👕👕👕", "3", "Count them: three."],
      ["I can see ...... shorts. 🩳🩳🩳🩳", "4", "Count them: four."],
      ["I can see ...... caps. 🧢🧢🧢🧢🧢", "5", "Count them: five."],
      ["Colour only ...... mugs. ☕☕☕", "3", "The page says: colour only 3 mugs."],
      ["Colour only ...... mugs. ☕☕☕☕", "4", "The page says: colour only 4 mugs."],
      ["I can see ...... camels. 🐪", "9", "The page shows 9 camels."],
      ["I can see ...... glasses of water. 🥛", "10", "The page shows 10 glasses."],
      ["I can see ...... cats. 🐱", "9", "The page shows 9 cats."],
      ["I can see ...... leaves. 🍂", "10", "The page shows 10 leaves."],
      ["Point, count, then ...... . ✏️", "trace", "The page says: point, count, then trace."]
    ],
    facts: [
      ["The page shows 3 t-shirts.", true, "Count then circle the number."],
      ["The page shows 4 shorts.", true, "Count then circle the number."],
      ["The page shows 5 caps.", true, "Count then circle the number."],
      ["The page says: colour only 3 mugs.", true, "Read the page."],
      ["The page says: colour only 4 mugs.", true, "Read the page."],
      ["The page shows 9 camels.", true, "Count and match."],
      ["The page shows 10 glasses of water.", true, "Count and match."],
      ["The page shows 9 cats and 10 leaves.", true, "Numbers Are Fun."],
      ["The page says: point, count, and match.", true, "Read the page."],
      ["3 comes after 2.", true, "Count: 2, 3."],
      ["6 comes before 5.", false, "5 comes before 6."],
      ["8 is more than 7.", true, "Yes."],
      ["10 is less than 9.", false, "10 is more than 9."],
      ["The number after 9 is 10.", true, "Count: 9, 10."]
    ],
    sections: [
      { icon: "👕", h: "Numbers Are Fun — look, count, and say (pages 43 and 93)", html: "<p><b>3</b> t-shirts · <b>4</b> shorts · <b>5</b> caps<br><b>9</b> cats · <b>10</b> leaves</p>" },
      { icon: "✏️", h: "It's Practice Time! — count then circle the number (page 45) and point, count, and match (page 95)", html: "<p>Count then circle the number: <b>4</b> t-shirts (2/4) · <b>5</b> caps (5/1) · <b>3</b> shorts (4/3).</p><p>Colour only <b>3</b> mugs. Colour only <b>4</b> mugs. (page 46)</p><p>Point, count, and match: <b>9</b> camels · <b>10</b> glasses of water.</p><p>Point, count, then trace <b>9</b> (nine suns) and <b>10</b> (ten watches), then follow the arrows and make the numbers. (page 94)</p>" }
    ],
    terms: [{ t: "count", d: "say the numbers one by one" }, { t: "match", d: "join the number to the pictures" }, { t: "circle", d: "draw a ring around it" }]
  });


  unitLesson({
    id: "kg2-en-u2story", title: "Let's Learn With a Story! (Unit 2: Mazen and Dina)", names: UFM,
    intro: "Listen, count, and act out with a friend: Mazen and Dina buy clothes. 👕",
    letters: ["M", "D", "S"],
    vocab: [["T-shirt", "👕"], ["dress", "👗"], ["shorts", "🩳"], ["skirt", "👚"], ["caps", "🧢"], ["buy", "🛍️"], ["clothes", "👚👕"], ["shop", "🏬"], ["pairs", "2️⃣"], ["count", "🔢"]],
    sentences: [
      ["Hi Mazen, I like your red ...... . 👕", "T-shirt", "Dina speaks first."],
      ["Thank you, Dina! I like your ...... . 👗", "dress", "Mazen answers."],
      ["Let's ...... clothes! 🛍️", "buy", "Picture 2."],
      ["I want 4 pairs of ...... . 🩳", "shorts", "Mazen says this."],
      ["I want 3 ...... . 👚", "skirts", "Dina says this."],
      ["Let's get 5 ...... too! 🧢", "caps", "Mazen says this."],
      ["Yes! Let's ...... ! 1,2,3,4,5! 🔢", "count", "Picture 4."],
      ["Yay! ...... is fun! 🛍️", "Shopping", "Mazen says this."],
      ["Mazen likes Dina's ...... . 👗", "dress", "Picture 1."],
      ["Dina likes Mazen's red ...... . 👕", "T-shirt", "Picture 1."]
    ],
    facts: [
      ["Dina says: I like your red T-shirt.", true, "Picture 1."],
      ["Mazen says: I like your dress.", true, "Picture 1."],
      ["Mazen wants 4 pairs of shorts.", true, "Picture 2."],
      ["Dina wants 3 skirts.", true, "Picture 3."],
      ["Mazen wants 5 caps.", true, "Picture 3."],
      ["They count 1, 2, 3, 4, 5.", true, "Picture 4."],
      ["Mazen says: Shopping is fun!", true, "Picture 4."],
      ["The page says: listen, count, and act out with a friend.", true, "Read the page."],
      ["They are in a clothes shop.", true, "Look at the pictures."],
      ["Dina wants 5 skirts.", false, "She wants 3 skirts."],
      ["Mazen wants 3 caps.", false, "He wants 5 caps."],
      ["Mazen's T-shirt is red.", true, "Picture 1."]
    ],
    sections: [
      { icon: "🛍️", h: "Let's Learn With a Story! — listen, count, and act out with a friend (page 53)", html: "<p>1 — Dina: <b>Hi Mazen, I like your red T-shirt.</b> / Mazen: <b>Thank you, Dina! I like your dress.</b><br>2 — Dina: <b>Let's buy clothes!</b> / Mazen: <b>I want 4 pairs of shorts.</b><br>3 — Dina: <b>I want 3 skirts.</b> / Mazen: <b>Let's get 5 caps too!</b><br>4 — Dina: <b>Yes! Let's count! 1,2,3,4,5!</b> / Mazen: <b>Yay! Shopping is fun!</b></p>" }
    ],
    terms: [{ t: "pairs", d: "two of the same thing" }, { t: "buy", d: "pay money and take it home" }, { t: "count", d: "say the numbers in order" }]
  });
  unitLesson({
    id: "kg2-en-manners2", title: "Lesson 3: Listen, Learn, and Sing! (My Belongings)", names: UFM,
    intro: "Take care of your belongings. Be clean and tidy. Celebrate differences. 🧺",
    letters: ["C", "T", "B"],
    vocab: [["belongings", "🎒"], ["clean", "🧼"], ["tidy", "🧺"], ["different", "🧒🧒"], ["same", "🟰"], ["kind", "💛"], ["happy", "😊"], ["socks", "🧦"], ["shoes", "👟"], ["pants", "👖"]],
    sentences: [
      ["Take care of your ...... . 🎒", "belongings", "The book says so."],
      ["Be clean and ...... . 🧺", "tidy", "The book says so."],
      ["Celebrate ...... . 🧒🧒", "differences", "The book says so."],
      ["It's okay to wear ...... things. 👕👖", "different", "The book says so."],
      ["I wear socks and ...... today. 👟", "shoes", "The song says so."],
      ["You wear ...... when we play. 👖", "pants", "The song says so."],
      ["We are ...... , that's okay. 🧒🧒", "different", "The song says so."],
      ["Kind and ...... every day. 😊", "happy", "The song says so."],
      ["Do we all wear the ...... clothes? 🟰", "same", "The teacher asks this."],
      ["Draw a picture of yourself wearing your favorite ...... . 👗", "clothes", "The page asks this."]
    ],
    facts: [
      ["Take care of your belongings.", true, "The book says so."],
      ["Be clean and tidy.", true, "The book says so."],
      ["Celebrate differences.", true, "The book says so."],
      ["The book says: It's okay to wear different things.", true, "Read the page."],
      ["The song says: We are different, that's okay.", true, "Read the song."],
      ["The song says: Kind and happy every day.", true, "Read the song."],
      ["The page says: Draw a picture of yourself wearing your favorite clothes.", true, "Read the page."],
      ["The page says: Now, you deserve a medal!", true, "Read the page."],
      ["The teacher asks: Do we all wear the same clothes?", true, "Read the page."],
      ["The page says: Circle the smiley face for the good actions.", true, "Read the page."],
      ["Leaving your clothes on the floor is tidy.", false, "That is messy."],
      ["Everyone must wear the same clothes.", false, "The book says differences are okay."]
    ],
    sections: [
      { icon: "🧺", h: "Lesson 3: Listen, Learn, and Sing! — listen, repeat, and discuss (page 51)", html: "<p><b>Take care of your belongings.</b><br><b>Be clean and tidy.</b><br><b>Celebrate differences. \"It's okay to wear different things.\"</b></p><p>Song: <b>I wear socks and shoes today, You wear pants when we play. We are different, that's okay, Kind and happy every day.</b></p>" },
      { icon: "😊", h: "It's Practice Time! (page 52)", html: "<p>Circle the smiley face for the good actions.</p><p><b>Draw a picture of yourself wearing your favorite clothes, then color it.</b></p><p>Now, you deserve a medal!</p><p>Discuss with your teacher: <b>Do we all wear the same clothes?</b></p>" }
    ],
    terms: [{ t: "belongings", d: "the things that are yours" }, { t: "tidy", d: "everything in its place" }, { t: "differences", d: "the ways we are not the same" }]
  });
  unitLesson({
    id: "kg2-en-u3story", title: "Let's Learn With a Story! (Unit 3: Farida and Bassem)", names: UFM,
    intro: "Listen and act out the dialog with a friend: Farida and Bassem count the days of the week. 📅",
    letters: ["F", "B", "D"],
    vocab: [["Farida", "👧"], ["Bassem", "👦"], ["day", "📅"], ["Monday", "1️⃣"], ["Sunday", "☀️"], ["Tuesday", "2️⃣"], ["yesterday", "⬅️"], ["tomorrow", "➡️"], ["week", "📆"], ["calendar", "🗓️"]],
    sentences: [
      ["Hi, ...... ! What day is it? 👦", "Bassem", "Farida speaks first."],
      ["Today is ...... ! 📅", "Monday", "Bassem answers."],
      ["Oh! ...... was Sunday? ☀️", "Yesterday", "Farida asks."],
      ["Yes! ...... is Tuesday. ➡️", "Tomorrow", "Bassem answers."],
      ["Let's ...... the days! 🔢", "count", "Bassem says this."],
      ["Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, ...... ! 📆", "Saturday", "Farida counts the days."],
      ["There are ...... days in the week. 📆", "7", "Bassem says this."],
      ["We did ...... ! 🎉", "it", "Bassem says this."],
      ["The children look at a ...... . 🗓️", "calendar", "Look at the picture."],
      ["Farida's friend is ...... . 👦", "Bassem", "Read the dialog."]
    ],
    facts: [
      ["Farida says: Hi, Bassem! What day is it?", true, "Read the dialog."],
      ["Bassem says: Today is Monday!", true, "Read the dialog."],
      ["Yesterday was Sunday.", true, "Bassem says: Yes!"],
      ["Tomorrow is Tuesday.", true, "Bassem says so."],
      ["They count the days together.", true, "Read the dialog."],
      ["There are 7 days in the week.", true, "Bassem says so."],
      ["Bassem says: We did it!", true, "Read the dialog."],
      ["The page says: listen and act out the dialog with a friend.", true, "Read the page."],
      ["The days are Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.", true, "Farida counts them."],
      ["There are 5 days in the week.", false, "There are 7."],
      ["Yesterday was Monday.", false, "Yesterday was Sunday."],
      ["Today is Tuesday.", false, "Today is Monday."]
    ],
    sections: [
      { icon: "📅", h: "Let's Learn With a Story! — listen and act out the dialog with a friend (page 79)", html: "<p>Farida: <b>Hi, Bassem! What day is it?</b><br>Bassem: <b>Today is Monday!</b><br>Farida: <b>Oh! Yesterday was Sunday?</b><br>Bassem: <b>Yes! Tomorrow is Tuesday.</b><br>Bassem: <b>Let's count the days!</b><br>Farida: <b>Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday!</b><br>Bassem: <b>There are 7 days in the week. We did it!</b></p>" }
    ],
    terms: [{ t: "yesterday", d: "the day before today" }, { t: "tomorrow", d: "the day after today" }, { t: "week", d: "seven days" }]
  });
  unitLesson({
    id: "kg2-en-manners3", title: "Lesson 3: Listen, Learn, and Sing! (Be Responsible)", names: UFM,
    intro: "Be responsible. Each day has a job. Use time wisely. Follow your weekly routine. ⏰",
    letters: ["R", "T", "J"],
    vocab: [["responsible", "✅"], ["job", "🧹"], ["time", "⏰"], ["wisely", "🧠"], ["routine", "📋"], ["weekly", "📆"], ["homework", "📚"], ["school", "🏫"], ["early", "🌅"], ["on time", "⏰"]],
    sentences: [
      ["Be ...... . Each day has a job. ✅", "responsible", "The book says so."],
      ["Each day has a ...... . 🧹", "job", "The book says so."],
      ["Use time ...... . ⏰", "wisely", "The book says so."],
      ["Follow your weekly ...... . 📋", "routine", "The book says so."],
      ["Sunday's ...... , I learn and write. 🏫", "school", "The song says so."],
      ["Friday's fun, I play just ...... ! 🎈", "right", "The song says so."],
      ["Every day, I know what to ...... . ✅", "do", "The song says so."],
      ["I use my time and follow ...... . 📋", "through", "The song says so."],
      ["Did you go to school on ...... ? ⏰", "time", "The page asks this."],
      ["Did you do your ...... before playing? 📚", "homework", "The page asks this."]
    ],
    facts: [
      ["Be responsible. Each day has a job.", true, "The book says so."],
      ["Use time wisely.", true, "The book says so."],
      ["Follow your weekly routine.", true, "The book says so."],
      ["The song says: Sunday's school, I learn and write.", true, "Read the song."],
      ["The song says: Friday's fun, I play just right!", true, "Read the song."],
      ["The song says: I use my time and follow through.", true, "Read the song."],
      ["The page asks: Did you go to school on time?", true, "Read the page."],
      ["The page asks: Did you do your homework before playing?", true, "Read the page."],
      ["The page asks: Did you do what you need to do today?", true, "Read the page."],
      ["If you coloured all 3 smiley faces, you deserve the Daily Task Hero Medal.", true, "Read the page."],
      ["The teacher asks: Why is it important to know what to do every day?", true, "Read the page."],
      ["Playing first and never doing homework is using time wisely.", false, "That is not wise."],
      ["A weekly routine means the same plan every week.", true, "Yes."]
    ],
    sections: [
      { icon: "⏰", h: "Lesson 3: Listen, Learn, and Sing! (page 77)", html: "<p><b>Be responsible. Each day has a job.</b><br><b>Use time wisely.</b><br><b>Follow your weekly routine.</b></p><p>Song: <b>Sunday's school, I learn and write, Friday's fun, I play just right! Every day, I know what to do, I use my time and follow through.</b></p>" },
      { icon: "😊", h: "It's Practice Time! (page 78)", html: "<p>Circle the smiley face for the good actions.</p><p>Colour the smiley faces if you did the following: <b>Did you go to school on time? · Did you do your homework before playing? · Did you do what you need to do today?</b></p><p>If you coloured all 3 smiley faces, you deserve the <b>Daily Task Hero Medal</b>, colour it.</p><p>Discuss with your teacher: <b>Why is it important to know what to do every day?</b></p>" }
    ],
    terms: [{ t: "responsible", d: "you do your own jobs" }, { t: "routine", d: "the things you do every day in order" }, { t: "wisely", d: "in a good way" }]
  });
  unitLesson({
    id: "kg2-en-u4story", title: "Let's Learn With a Story! (Unit 4: Gamila and Omneya)", names: UFM,
    intro: "Listen and talk about your daily routine: Gamila and Omneya meet before school. 🌅",
    letters: ["G", "O", "R"],
    vocab: [["routine", "📋"], ["get up", "🌅"], ["breakfast", "🥣"], ["lunch", "🥗"], ["dinner", "🍽️"], ["noon", "🕛"], ["night", "🌙"], ["bed", "🛏️"], ["morning", "☀️"], ["school", "🏫"]],
    sentences: [
      ["Good ...... , Omneya! 🌅", "morning", "Gamila speaks first."],
      ["Good morning, ...... ! 👧", "Gamila", "Omneya answers."],
      ["Tell me about your daily ...... . 📋", "routine", "Gamila asks."],
      ["I get up in the ...... . 🌅", "morning", "Omneya answers."],
      ["Me too! I have ...... . 🥣", "breakfast", "Gamila says this."],
      ["Then, I go to ...... . 🏫", "school", "Omneya says this."],
      ["I go to school ...... ! 🏫", "too", "Gamila says this."],
      ["At ...... , I have lunch. 🕛", "noon", "Omneya says this."],
      ["At ...... , I have dinner. 🌙", "night", "Gamila says this."],
      ["After dinner, I go to ...... . 🛏️", "bed", "Gamila says this."]
    ],
    facts: [
      ["Gamila says: Good morning, Omneya!", true, "Read the dialog."],
      ["Omneya says: Good morning, Gamila!", true, "Read the dialog."],
      ["Gamila asks: Tell me about your daily routine.", true, "Read the dialog."],
      ["Omneya gets up in the morning.", true, "Read the dialog."],
      ["Gamila has breakfast.", true, "Read the dialog."],
      ["Omneya goes to school.", true, "Read the dialog."],
      ["Omneya has lunch at noon.", true, "Read the dialog."],
      ["Gamila has dinner at night.", true, "Read the dialog."],
      ["Gamila goes to bed after dinner.", true, "Read the dialog."],
      ["The page says: listen and talk about your daily routine.", true, "Read the page."],
      ["Omneya has lunch at night.", false, "She has lunch at noon."],
      ["Gamila goes to school in the evening.", false, "She goes to school in the morning."]
    ],
    sections: [
      { icon: "🌅", h: "Let's Learn With a Story! — listen and talk about your daily routine (page 103)", html: "<p>Gamila: <b>Good morning, Omneya!</b><br>Omneya: <b>Good morning, Gamila!</b><br>Gamila: <b>Tell me about your daily routine.</b><br>Omneya: <b>I get up in the morning.</b><br>Gamila: <b>Me too! I have breakfast.</b><br>Omneya: <b>Then, I go to school.</b><br>Gamila: <b>I go to school too!</b><br>Omneya: <b>At noon, I have lunch.</b><br>Gamila: <b>At night, I have dinner.</b><br>Omneya: <b>What do you do after dinner?</b><br>Gamila: <b>I go to bed.</b></p>" }
    ],
    terms: [{ t: "routine", d: "what you do every day" }, { t: "noon", d: "the middle of the day" }, { t: "get up", d: "leave your bed in the morning" }]
  });
  unitLesson({
    id: "kg2-en-manners4", title: "Lesson 3: Listen, Learn, and Sing! (Hygiene and Healthy Food)", names: UFM,
    intro: "Take care of your personal hygiene. Be neat. Eat healthy food. 🪥",
    letters: ["H", "N", "F"],
    vocab: [["hygiene", "🧼"], ["neat", "🧺"], ["healthy", "🥗"], ["food", "🍽️"], ["teeth", "🦷"], ["brush", "🪥"], ["room", "🛏️"], ["clean", "🧹"], ["early", "🌅"], ["choose", "👉"]],
    sentences: [
      ["Take care of your personal ...... . 🧼", "hygiene", "The book says so."],
      ["Be ...... . 🧺", "neat", "The book says so."],
      ["Eat ...... food. 🥗", "healthy", "The book says so."],
      ["I wake up ...... , I'm on the go. 🌅", "early", "The song says so."],
      ["...... my teeth, then clean my room so! 🪥", "brush", "The song says so."],
      ["Healthy food is what I ...... . 🥗", "choose", "The song says so."],
      ["Routine Champion, I never ...... . 🏆", "lose", "The song says so."],
      ["Did you brush your ...... ? 🦷", "teeth", "The page asks this."],
      ["Did you eat ...... ? 🥗", "healthy", "The page asks this."],
      ["Did you ...... your room? 🧹", "clean", "The page asks this."]
    ],
    facts: [
      ["Take care of your personal hygiene.", true, "The book says so."],
      ["Be neat.", true, "The book says so."],
      ["Eat healthy food.", true, "The book says so."],
      ["The song says: I wake up early, I'm on the go.", true, "Read the song."],
      ["The song says: brush my teeth, then clean my room so!", true, "Read the song."],
      ["The song says: Healthy food is what I choose.", true, "Read the song."],
      ["The song says: Routine Champion, I never lose.", true, "Read the song."],
      ["The page asks: Did you brush your teeth?", true, "Read the page."],
      ["The page asks: Did you eat healthy?", true, "Read the page."],
      ["The page asks: Did you clean your room?", true, "Read the page."],
      ["If you coloured all 3 smiley faces, you deserve the Routine Champion Medal.", true, "Read the page."],
      ["The teacher asks: Why is it important to know what to do each day?", true, "Read the page."],
      ["Sweets and crisps are the healthy food the page shows.", false, "The page shows fruit, vegetables and fish."]
    ],
    sections: [
      { icon: "🪥", h: "Lesson 3: Listen, Learn, and Sing! (page 101)", html: "<p><b>Take care of your personal hygiene.</b><br><b>Be neat.</b><br><b>Eat healthy food.</b></p><p>Song: <b>I wake up early, I'm on the go, brush my teeth, then clean my room so! Healthy food is what I choose, Routine Champion, I never lose.</b></p>" },
      { icon: "😊", h: "It's Practice Time! (page 102)", html: "<p>Circle the smiley face for the good actions.</p><p>Colour the smiley faces if you did the following: <b>Did you brush your teeth? · Did you eat healthy? · Did you clean your room?</b></p><p>If you coloured all 3 smiley faces, you deserve the <b>Routine Champion Medal</b>, colour it.</p><p>Discuss with your teacher: <b>Why is it important to know what to do each day?</b></p>" }
    ],
    terms: [{ t: "hygiene", d: "keeping your body clean" }, { t: "neat", d: "clean and in order" }, { t: "healthy", d: "good for your body" }]
  });


})();
