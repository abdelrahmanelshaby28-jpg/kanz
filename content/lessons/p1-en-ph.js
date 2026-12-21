/* Grade 1 – English phonics (12 lessons, one or two letters each; original word lists) */
(() => {
  let seed = 3;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const W = {
    t: [["tiger", "🐯"], ["tomato", "🍅"], ["teacher", "👩‍🏫"], ["tree", "🌳"], ["table", "🪑"], ["turtle", "🐢"], ["tent", "⛺"], ["train", "🚆"], ["tooth", "🦷"], ["tea", "🍵"]],
    i: [["ink", "🖋️"], ["insect", "🐞"], ["igloo", "🧊"], ["iguana", "🦎"], ["ill", "🤒"], ["in", "📥"], ["inch", "📏"], ["itch", "🦟"], ["iron", "🔌"], ["ice", "🧊"]],
    s: [["sun", "☀️"], ["snake", "🐍"], ["spoon", "🥄"], ["spider", "🕷️"], ["star", "⭐"], ["sock", "🧦"], ["seal", "🦭"], ["six", "6️⃣"], ["sand", "🏖️"], ["soap", "🧼"]],
    a: [["apple", "🍎"], ["ant", "🐜"], ["axe", "🪓"], ["arrow", "🏹"], ["alligator", "🐊"], ["astronaut", "👨‍🚀"], ["avocado", "🥑"], ["ambulance", "🚑"], ["anchor", "⚓"], ["acrobat", "🤸"]],
    n: [["nurse", "👩‍⚕️"], ["net", "🥅"], ["nest", "🪺"], ["nose", "👃"], ["nut", "🥜"], ["nine", "9️⃣"], ["night", "🌙"], ["necklace", "📿"], ["newspaper", "📰"], ["noodles", "🍜"]],
    p: [["panda", "🐼"], ["parrot", "🦜"], ["pizza", "🍕"], ["pot", "🍲"], ["pig", "🐷"], ["pen", "🖊️"], ["pear", "🍐"], ["penguin", "🐧"], ["peach", "🍑"], ["popcorn", "🍿"]],
    h: [["hat", "🎩"], ["horse", "🐎"], ["hand", "✋"], ["house", "🏠"], ["hair", "💇"], ["hen", "🐔"], ["heart", "❤️"], ["honey", "🍯"], ["helicopter", "🚁"], ["hamburger", "🍔"]],
    d: [["dog", "🐶"], ["duck", "🦆"], ["door", "🚪"], ["doll", "🪆"], ["drum", "🥁"], ["desk", "🗄️"], ["dolphin", "🐬"], ["donut", "🍩"], ["dinosaur", "🦕"], ["dress", "👗"]],
    e: [["egg", "🥚"], ["elephant", "🐘"], ["envelope", "✉️"], ["elbow", "💪"], ["eagle", "🦅"], ["ear", "👂"], ["eye", "👁️"], ["eggplant", "🍆"], ["elf", "🧝"], ["earth", "🌍"]],
    r: [["rocket", "🚀"], ["robot", "🤖"], ["red", "🟥"], ["rabbit", "🐰"], ["rain", "🌧️"], ["ring", "💍"], ["rose", "🌹"], ["rainbow", "🌈"], ["radio", "📻"], ["rice", "🍚"]],
    c: [["cake", "🎂"], ["car", "🚗"], ["carrot", "🥕"], ["cat", "🐱"], ["cup", "☕"], ["cow", "🐄"], ["camel", "🐫"], ["candle", "🕯️"], ["cap", "🧢"], ["corn", "🌽"]],
    k: [["king", "🤴"], ["kite", "🪁"], ["key", "🔑"], ["kitchen", "🍳"], ["kangaroo", "🦘"], ["koala", "🐨"], ["kettle", "🫖"], ["kiwi", "🥝"], ["kid", "🧒"], ["kitten", "🐈"]],
    m: [["milk", "🥛"], ["mouse", "🐭"], ["moon", "🌙"], ["monkey", "🐒"], ["mango", "🥭"], ["map", "🗺️"], ["melon", "🍈"], ["mushroom", "🍄"], ["mask", "🎭"], ["money", "💰"]],
    g: [["guitar", "🎸"], ["grapes", "🍇"], ["goat", "🐐"], ["gloves", "🧤"], ["gift", "🎁"], ["girl", "👧"], ["goose", "🪿"], ["garden", "🌷"], ["gorilla", "🦍"], ["ghost", "👻"]],
    o: [["olive", "🫒"], ["ostrich", "🐦"], ["octopus", "🐙"], ["orange", "🍊"], ["owl", "🦉"], ["ox", "🐂"], ["otter", "🦦"], ["onion", "🧅"], ["oven", "♨️"], ["oil", "🛢️"]],
    f: [["fish", "🐟"], ["frog", "🐸"], ["fox", "🦊"], ["fork", "🍴"], ["fan", "🪭"], ["flower", "🌸"], ["fire", "🔥"], ["feather", "🪶"], ["foot", "🦶"], ["flag", "🚩"]],
    b: [["bike", "🚲"], ["ball", "⚽"], ["banana", "🍌"], ["bear", "🐻"], ["bee", "🐝"], ["bus", "🚌"], ["book", "📖"], ["boat", "⛵"], ["bread", "🍞"], ["bird", "🐦"]],
    l: [["leaf", "🍃"], ["lamp", "💡"], ["lion", "🦁"], ["lemon", "🍋"], ["lock", "🔒"], ["ladder", "🪜"], ["lollipop", "🍭"], ["lizard", "🦎"], ["log", "🪵"], ["leg", "🦵"]],
    j: [["jar", "🫙"], ["jam", "🍓"], ["jacket", "🧥"], ["jeans", "👖"], ["jelly", "🍮"], ["juice", "🧃"], ["jet", "✈️"], ["jellyfish", "🪼"], ["jug", "🥛"], ["joy", "😄"]],
    u: [["umbrella", "☂️"], ["up", "⬆️"], ["under", "⬇️"], ["unlock", "🔓"], ["uncle", "👨"], ["upset", "😟"], ["unicorn", "🦄"], ["uniform", "👔"], ["us", "👫"], ["ugly", "👹"]]
  };
  const AB = "abcdefghijklmnopqrstuvwxyz".split("");
  const SIM = { b: "dp", d: "bp", p: "bq", m: "nw", n: "mh", u: "vn", i: "lj", l: "it", g: "qj", a: "oe", e: "ai", c: "ko", o: "ac", h: "nk", f: "tv", t: "fl", j: "ig", k: "ch", r: "nv", s: "zc" };
  const others = (x, ls) => { const out = []; const add = c => { if (c && c !== x && !out.includes(c) && out.length < 3) out.push(c); }; shuf((SIM[x] || "").split("")).forEach(add); shuf(ls).forEach(add); shuf(AB).forEach(add); return out; };
  const allWords = Object.keys(W).flatMap(k => W[k].map(w => [...w, k]));
  const wd = w => w[1] + " " + w[0];
  const scr = (w, n) => { const out = []; for (let t = 0; t < 40 && out.length < n; t++) { const s = shuf(w.split("")).join(""); if (s !== w && !out.includes(s)) out.push(s); } return out; };
  const misspell = w => { const v = "aeiou", out = new Set(); for (let i = 0; i < w.length && out.size < 6; i++) { if (v.includes(w[i])) for (const c of v) if (c !== w[i]) out.add(w.slice(0, i) + c + w.slice(i + 1)); } out.add(w + w[w.length - 1]); out.add(w.slice(0, -1)); return shuf([...out].filter(x => x !== w)).slice(0, 3); };

  const TYPES = [
    ["First letter", (w, x, ls) => C(`What is the first letter of "${w[0]}" ${w[1]}?`, [x, ...others(x, ls)], `${w[0]} starts with ${x}.`)],
    ["Missing letter", (w, x, ls) => C(`Complete: _${w[0].slice(1)} ${w[1]}`, [x, ...others(x, ls)], w[0])],
    ["Find the picture", (w, x) => C(`Which picture starts with ${x.toUpperCase()}? (Hint: it ends with "${w[0].slice(-1)}" and has ${w[0].length} letters.)`, [wd(w), ...shuf(allWords.filter(z => z[2] !== x)).slice(0, 3).map(wd)], `${w[0]} starts with ${x}.`)],
    ["Same first sound", (w, x) => { const m = shuf(W[x].filter(z => z !== w))[0]; return C(`"${w[0]}" ${w[1]} begins with the same sound as:`, [wd(m), ...shuf(allWords.filter(z => z[2] !== x)).slice(0, 3).map(wd)], `${w[0]} and ${m[0]} both start with ${x}.`); }],
    ["Choose the word", (w, x) => C(`Choose the word for this picture: ${w[1]}`, [w[0], ...shuf(allWords.filter(z => z[2] !== x)).slice(0, 3).map(z => z[0])], w[0])],
    ["Unscramble", (w) => { const s = scr(w[0], 1)[0]; return s ? C(`Unscramble: ${s.split("").join(" ")} ${w[1]}`, [w[0], ...scr(w[0], 4).filter(z => z !== s).slice(0, 3)].concat(misspell(w[0])).filter((z, i, a) => a.indexOf(z) === i).slice(0, 4), w[0]) : null; }],
    ["Spell it right", (w) => C(`Which word is spelled correctly? ${w[1]}`, [w[0], ...misspell(w[0])], w[0])],
    ["Name the picture", (w, x) => C(`What is this? ${w[1]}`, [w[0], ...shuf(W[x].filter(z => z !== w)).slice(0, 3).map(z => z[0])], w[0])],
    ["True", (w, x) => T(`"${w[0]}" ${w[1]} starts with the letter ${x}.`, true, "True.")],
    ["False", (w, x, ls) => { const y = others(x, ls)[0]; return T(`"${w[0]}" ${w[1]} starts with the letter ${y}.`, false, `False: ${w[0]} starts with ${x}.`); }],
    ["How many letters?", (w) => { const n = w[0].length; return C(`How many letters are in "${w[0]}" ${w[1]}?`, [n, n + 1, n - 1, n + 2].map(String), w[0].split("").join("-")); }],
    ["Last letter", (w) => { const z = w[0].slice(-1); return C(`What is the last letter of "${w[0]}" ${w[1]}?`, [z, ...shuf(AB.filter(c => c !== z)).slice(0, 3)], w[0]); }]
  ];
  const NAMES = ["First letter", "Missing letter", "Find the picture", "Unscramble", "Spell it right", "Name the picture", "True or false?", "Sound detective", "Letter counting", "Big challenge"];

  function ph(id, title, ls) {
    seed = 17 + id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const pools = TYPES.map(([, g]) => shuf(ls.flatMap(x => W[x].map(w => g(w, x, ls)).filter(Boolean))));
    const seen = new Set();
    const lists = pools.map(p => p.filter(q => q && (!q.o || new Set(q.o).size === 4) && !seen.has(q.q) && seen.add(q.q)));
    // two-letter lessons: each pool has 20 items, single-letter: 10 — fill every level to 10
    const levels = NAMES.map((name, i) => {
      const qs = [];
      const take = j => { while (lists[j] && lists[j].length && qs.length < 10) qs.push(lists[j].shift()); };
      take(i); for (let j = 0; j < lists.length && qs.length < 10; j++) take(j);
      return { name, questions: shuf(qs) };
    });
    const up = ls.map(x => x.toUpperCase() + x);
    registerLesson({ id, lang: "en", title,
      intro: `Let's learn the sound${ls.length > 1 ? "s" : ""} of ${up.join(" and ")}! Say each word slowly and listen to the first sound. 🔤`,
      sections: [{ icon: "🔤", h: "Our letters", html: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.6em">${ls.map(x => `<div style="text-align:center;border:2px dashed #c9b6ff;border-radius:14px;padding:.5em"><div style="font-size:2.2em;font-weight:800">${x.toUpperCase()} ${x}</div><div>${W[x].map(wd).join("<br>")}</div></div>`).join("")}</div>` },
        { icon: "💡", h: "Tip", html: `<p>Clap the sounds: <b>${W[ls[0]][0][0].split("").join(" – ")}</b>. The first sound is the first letter!</p>` }],
      terms: ls.map(x => ({ t: `${x.toUpperCase()} ${x}`, d: W[x].slice(0, 5).map(w => w[0]).join(", ") })),
      levels });
  }
  ph("p1-en-1-2", "Phonics: Tt", ["t"]);
  ph("p1-en-1-4", "Phonics: Ii", ["i"]);
  ph("p1-en-2-2", "Phonics: Ss", ["s"]);
  ph("p1-en-2-4", "Phonics: Aa", ["a"]);
  ph("p1-en-3-2", "Phonics: Nn and Pp", ["n", "p"]);
  ph("p1-en-3-4", "Phonics: Hh and Dd", ["h", "d"]);
  ph("p1-en-4-2", "Phonics: Ee and Rr", ["e", "r"]);
  ph("p1-en-4-4", "Phonics: Cc and Kk", ["c", "k"]);
  ph("p1-en-5-2", "Phonics: Mm and Gg", ["m", "g"]);
  ph("p1-en-5-4", "Phonics: Oo and Ff", ["o", "f"]);
  ph("p1-en-6-2", "Phonics: Bb and Ll", ["b", "l"]);
  ph("p1-en-6-4", "Phonics: Jj and Uu", ["j", "u"]);
})();
