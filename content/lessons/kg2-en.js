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
        C(`Find the letter ${x}:`, [x, ...lettersBut(x, ls)], ""),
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
      return [C(`Which word does NOT start with ${x}?`, [wd(shuf(wordsNot(x))[0]), ...shuf(own).slice(0, 3).map(wd)], ""),
              C(`Three pictures start with ${x}. Which one does not?`, [wd(shuf(wordsNot(x))[0]), ...shuf(own).slice(0, 3).map(wd)], "")];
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
      P[2].push(C(`Find ${c}:`, [sw(c, i % 2), ...shuf(K.filter(k => k !== c)).slice(0, 3).map(k => sw(k, i % 2))], ""));
      const w = K[(i + 3) % K.length];
      P[6].push(T(`This is ${c}: ${sw(c, 0)}`, true, "True."));
      P[6].push(T(`This is ${w}: ${sw(c, 1)}`, false, `False: it is ${c}.`));
    });
    OBJ.forEach(([e, n, c], i) => {
      P[3 + (i % 2)].push(C(`What color is ${n}? <span style="font-size:1.6em">${e}</span>`, o4(c), `${n[0].toUpperCase() + n.slice(1)} is ${c}.`));
      P[5].push(T(`${n[0].toUpperCase() + n.slice(1)} ${e} is ${i % 2 ? c : K[(K.indexOf(c) + 2) % K.length]}.`, i % 2 === 1, `It is ${c}.`));
    });
    K.forEach(c => { const own = OBJ.filter(o => o[2] === c); if (own.length) P[7].push(C(`Which one is ${c}?`, [own[0][0] + " " + own[0][1], ...shuf(OBJ.filter(o => o[2] !== c)).slice(0, 3).map(o => o[0] + " " + o[1])], "")); });
    K.forEach(c => { const own = OBJ.filter(o => o[2] === c); if (own.length > 1) P[7].push(C(`Find another ${c} thing:`, [own[1][0] + " " + own[1][1], ...shuf(OBJ.filter(o => o[2] !== c)).slice(0, 3).map(o => o[0] + " " + o[1])], "")); });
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
      P[2].push(C(`Find the ${n}:`, [e, ...shuf(A.filter(a => a[0] !== n).map(a => a[1])).slice(0, 3)], ""));
      if (snd) P[3].push(C(`What does the ${n} ${e} say?`, o4(A.map(a => a[3]).filter(Boolean), snd), `The ${n} says "${snd}".`));
      if (snd) P[7].push(C(`Which animal says "${snd}"?`, [n + " " + e, ...shuf(A.filter(a => a[3] && a[3] !== snd).map(a => a[0] + " " + a[1])).slice(0, 3)], ""));
      P[4].push(C(`Where does the ${n} ${e} live?`, o4(["on a farm", "in the sea", "in the wild", "at home (pet)", "in a pond", "in the desert", "in a garden"], { farm: "on a farm", sea: "in the sea", wild: "in the wild", pet: "at home (pet)", pond: "in a pond", desert: "in the desert", garden: "in a garden" }[home]), ""));
      if (["kitten", "puppy", "lamb", "chick", "duckling", "piglet", "cub", "foal", "tadpole", "bunny", "owlet"].includes(baby) && !(baby === "chick" && n === "bird") && !(baby === "cub" && n !== "lion") && !(baby === "foal" && n !== "horse"))
        P[5].push(C(`A baby ${n} ${e} is called a…`, o4(["kitten", "puppy", "lamb", "chick", "duckling", "piglet", "cub", "foal", "tadpole", "bunny", "owlet"], baby), `A baby ${n} is a ${baby}.`));
      if (legs !== 10) P[6].push(C(`How many legs does a ${n} ${e} have?`, [legs, ...[0, 2, 4, 6, 8].filter(x => x !== legs).slice(0, 3)].map(String), `A ${n} has ${legs} legs.`));
      const wrong = A[(i + 5) % A.length][0];
      P[8].push(T(`This is a ${i % 2 ? n : wrong}: ${e}`, i % 2 === 1, `It is a ${n}.`));
    });
    [["The fish can swim. 🐟", true], ["The bird can fly. 🐦", true], ["The elephant is very small. 🐘", false], ["The giraffe has a long neck. 🦒", true], ["The snake has four legs. 🐍", false], ["The cow gives us milk. 🐄", true], ["The hen gives us eggs. 🐔", true], ["The fish lives in the desert. 🐟", false], ["The rabbit has long ears. 🐰", true], ["The camel lives in the sea. 🐪", false], ["The bee makes honey. 🐝", true], ["The lion is a pet at home. 🦁", false], ["The zebra has stripes. 🦓", true], ["The monkey likes bananas. 🐒", true], ["The whale is a tiny animal. 🐋", false]].forEach(([s, t]) => P[9].push(T(s, t, t ? "True." : "False.")));
    [["Which animal can fly?", "bird 🐦", ["cow 🐄", "fish 🐟", "pig 🐷"]], ["Which animal gives us milk?", "cow 🐄", ["lion 🦁", "frog 🐸", "snake 🐍"]], ["Which animal gives us eggs?", "hen 🐔", ["dog 🐶", "horse 🐎", "monkey 🐒"]], ["Which animal has a long neck?", "giraffe 🦒", ["pig 🐷", "cat 🐱", "duck 🦆"]], ["Which animal makes honey?", "bee 🐝", ["ant 🐜", "fish 🐟", "goat 🐐"]], ["Which animal is the biggest?", "elephant 🐘", ["mouse 🐭", "cat 🐱", "rabbit 🐰"]], ["Which animal lives in water?", "fish 🐟", ["camel 🐪", "lion 🦁", "hen 🐔"]], ["Which animal has 8 arms?", "octopus 🐙", ["crab 🦀", "whale 🐋", "frog 🐸"]]].forEach(([q, a, w]) => P[9].push(C(q, [a, ...w], "")));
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
})();
