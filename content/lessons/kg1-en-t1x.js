/* page markers (kanz page-reference pass) */
(() => {
  const g = (typeof window !== "undefined") ? window : globalThis;
  const inner = g.registerLesson;
  const PG = {"kg1-en-18":"Page 10"};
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
/* KG1 – English Term 1: the maths part of the book (numbers 1-5, five shapes) and the unit projects.
   Built from the ministry KG1 English book (Term 1): each unit carries one number, one shape and one project. */
(() => {
  let seed = 991;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const em = w => w[1] + " " + w[0];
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
    const clean = pools.map(([name, qs]) => [name, qs.filter(q => { if (!q || seen.has(q.q)) return false; seen.add(q.q); return true; })]);
    const levels = clean.slice(0, 10).map(([name, qs]) => ({ name, questions: qs.slice(0, 10) }));
    const left = clean.slice(0, 10).flatMap(([, qs]) => qs.slice(10)).concat(clean.slice(10).flatMap(([, qs]) => qs));
    for (const lv of levels) { while (lv.questions.length < 10 && left.length) lv.questions.push(left.shift()); }
    levels.forEach((lv, i) => { if (i === 9) lv.name = "Big challenge"; });
    return levels;
  }
  function ensure(pools, fns, min) {
    const seen = new Set(); pools.forEach(([, qs]) => qs.forEach(q => seen.add(q.q)));
    let total = seen.size;
    for (const fn of fns) { if (total >= (min || 130)) break; for (const q of fn()) { if (seen.has(q.q)) continue; seen.add(q.q); total++; pools[pools.length - 1][1].push(q); } }
  }
  const NUM = [["one", 1, "1️⃣"], ["two", 2, "2️⃣"], ["three", 3, "3️⃣"], ["four", 4, "4️⃣"], ["five", 5, "5️⃣"]];
  const numWord = n => NUM.find(x => x[1] === n)[0];
  const DOT = "⭐";
  function padGen(W) {
    return [
      () => W.map(w => T(`"${w[0]}" is in this lesson.`, true, `Yes, ${w[0]} is here.`)),
      () => W.map(w => C(`Which picture shows "${w[0]}"?`, opt4(em(w), pick(W, 3, w).map(em)), `"${w[0]}" is ${w[1]}.`)),
      () => W.map(w => C(`How many letters are in "${w[0]}"?`, opt4(String(w[0].length), ["2", "3", "4", "5", "6"].filter(n => n !== String(w[0].length))), `"${w[0]}" has ${w[0].length} letters.`))
    ];
  }

  /* ================= Numbers 1–5 ================= */
  (() => {
    const P = [];
    P.push(["Count the stars", NUM.map(([w, n, e]) => C(`How many stars? ${DOT.repeat(n)}`, opt4(w, NUM.filter(x => x[1] !== n).map(x => x[0])), `There are ${w} stars.`))]);
    P.push(["Count the dots", NUM.map(([w, n]) => C(`How many dots? ${"🔵".repeat(n)}`, opt4(w, NUM.filter(x => x[1] !== n).map(x => x[0])), `There are ${w} dots.`))]);
    P.push(["Number and picture", NUM.map(([w, n, e]) => C(`Which picture shows ${w}?`, opt4(DOT.repeat(n), NUM.filter(x => x[1] !== n).map(x => DOT.repeat(x[1]))), `${w} is ${n} stars.`))]);
    P.push(["Number words", NUM.map(([w, n, e]) => C(`Which word is the number ${n}?`, opt4(w, NUM.filter(x => x[1] !== n).map(x => x[0])), `${n} is ${w}.`))]);
    P.push(["Number and digit", NUM.map(([w, n, e]) => C(`Which digit is "${w}"?`, opt4(String(n), NUM.filter(x => x[1] !== n).map(x => String(x[1]))), `"${w}" is ${n}.`))]);
    P.push(["Next number", [1, 2, 3, 4].map(n => C(`${n}, ... what comes next?`, opt4(numWord(n + 1), NUM.filter(x => x[1] !== n + 1).map(x => x[0])), `After ${numWord(n)} comes ${numWord(n + 1)}.`))]);
    P.push(["Before number", [2, 3, 4, 5].map(n => C(`..., ${n}. What comes before?`, opt4(numWord(n - 1), NUM.filter(x => x[1] !== n - 1).map(x => x[0])), `Before ${numWord(n)} comes ${numWord(n - 1)}.`))]);
    P.push(["More or less", [
      C("Which is more: two or four?", opt4("four", ["two", "one", "three"]), "Four is more than two."),
      C("Which is less: five or three?", opt4("three", ["five", "four", "two"]), "Three is less than five."),
      C("Which is more: one or five?", opt4("five", ["one", "two", "three"]), "Five is more than one."),
      C("Which is less: four or two?", opt4("two", ["four", "five", "three"]), "Two is less than four."),
      C("Which number is the biggest?", opt4("five", ["one", "two", "three"]), "Five is the biggest."),
      C("Which number is the smallest?", opt4("one", ["three", "four", "five"]), "One is the smallest."),
      C("I have 2 apples and 1 apple. How many apples?", opt4("three", ["two", "four", "five"]), "Two and one make three."),
      C("I have 1 ball and 2 balls. How many balls?", opt4("three", ["two", "four", "five"]), "One and two make three."),
      C("I have 2 cookies and 2 cookies. How many cookies?", opt4("four", ["three", "five", "two"]), "Two and two make four."),
      C("I have 1 cake and 4 cakes. How many cakes?", opt4("five", ["four", "three", "two"]), "One and four make five.")
    ]]);
    P.push(["Numbers around me", [
      C("How many wheels does a bicycle have?", opt4("two", ["one", "three", "four"]), "A bicycle has two wheels."),
      C("How many legs does a cat have?", opt4("four", ["two", "three", "five"]), "A cat has four legs."),
      C("How many fingers on one hand?", opt4("five", ["three", "four", "two"]), "One hand has five fingers."),
      C("How many eyes do you have?", opt4("two", ["one", "three", "four"]), "You have two eyes."),
      C("How many noses do you have?", opt4("one", ["two", "three", "four"]), "You have one nose."),
      C("How many ears do you have?", opt4("two", ["one", "four", "five"]), "You have two ears."),
      C("How many legs does a bird have?", opt4("two", ["four", "three", "five"]), "A bird has two legs."),
      C("How many wheels does a car have?", opt4("four", ["two", "three", "five"]), "A car has four wheels.")
    ]]);
    P.push(["Say and show", NUM.flatMap(([w, n]) => [
      C(`Show ${w} fingers. How many fingers?`, opt4(w, NUM.filter(x => x[1] !== n).map(x => x[0])), `You show ${w}.`),
      T(`${n} comes after ${numWord(Math.max(1, n - 1))}.`, true, `Yes, ${n} comes after ${numWord(Math.max(1, n - 1))}.`)
    ])]);
    const SETS = [["🍎", "apples"], ["🐟", "fish"], ["🎈", "balloons"], ["🌸", "flowers"], ["🚗", "cars"], ["🧸", "toys"]];
    P.push(["Count them", SETS.flatMap(([e, name]) => NUM.map(([w, n]) => C(`How many ${name}? ${e.repeat(n)}`, opt4(w, NUM.filter(x => x[1] !== n).map(x => x[0])), `There are ${w} ${name}.`)))]);
    P.push(["Which is more?", [1, 2, 3, 4].flatMap(a => [a + 1, a + 2].filter(b => b <= 5).map(b => C(`Which is more: ${numWord(a)} or ${numWord(b)}?`, opt4(numWord(b), NUM.filter(x => x[1] !== b && x[1] !== a).map(x => x[0])), `${numWord(b)} is more than ${numWord(a)}.`)))]);
    P.push(["Which is less?", [2, 3, 4, 5].flatMap(b => [1, 2, 3].filter(a => a < b).map(a => C(`Which is less: ${numWord(a)} or ${numWord(b)}?`, opt4(numWord(a), NUM.filter(x => x[1] !== b && x[1] !== a).map(x => x[0])), `${numWord(a)} is less than ${numWord(b)}.`)))]);
    P.push(["Big challenge", []]);
    ensure(P, [...padGen(NUM.map(x => [x[0], x[2]]))], 130);
    registerLesson({
      id: "kg1-en-18", lang: "en", title: "Numbers 1–5",
      intro: "Unit 1 has one, Unit 2 has two, Unit 3 has three, Unit 4 has four, and we count to five. 🔢",
      sections: [
        { icon: "1️⃣", h: "Count from 1 to 5", html: "<p>one 1 · two 2 · three 3 · four 4 · five 5</p>" },
        { icon: "⭐", h: "Count and say", html: "<p>Point to each star and say the number: ⭐ one, ⭐⭐ two, ⭐⭐⭐ three.</p>" },
        { icon: "➕", h: "One more", html: "<p>When we add one more, the number grows: one, two, three, four, five.</p>" }
      ],
      terms: [{ t: "one", d: "1" }, { t: "three", d: "3" }, { t: "five", d: "5" }],
      levels: build(P)
    });
  })();

  /* ================= Shapes ================= */
  (() => {
    const S = [["circle", "⭕", 0], ["square", "🟦", 4], ["triangle", "🔺", 3], ["star", "⭐", 5], ["heart", "❤️", 0]];
    const P = [];
    P.push(["Name the shape", S.map(([n, e]) => C(`What shape is this? ${e}`, opt4(n, S.filter(x => x[0] !== n).map(x => x[0])), `${e} is a ${n}.`))]);
    P.push(["Find the shape", S.map(([n, e]) => C(`Which picture is a ${n}?`, opt4(e, S.filter(x => x[0] !== n).map(x => x[1])), `The ${n} is ${e}.`))]);
    P.push(["Sides and corners", [
      C("How many sides does a square have?", opt4("four", ["three", "five", "two"]), "A square has four sides."),
      C("How many sides does a triangle have?", opt4("three", ["four", "two", "five"]), "A triangle has three sides."),
      C("Which shape has no straight sides?", opt4("circle", ["square", "triangle", "star"]), "A circle is round, with no straight sides."),
      C("Which shape has four equal sides?", opt4("square", ["triangle", "circle", "heart"]), "A square has four equal sides."),
      C("How many points does a star have?", opt4("five", ["three", "four", "two"]), "This star has five points."),
      C("Which shape looks like the moon?", opt4("circle", ["square", "triangle", "star"]), "The moon is round like a circle."),
      C("Which shape is on a flag?", opt4("star", ["circle", "heart", "square"]), "Many flags have a star."),
      C("Which shape means love?", opt4("heart", ["square", "triangle", "star"]), "The heart means love.")
    ]]);
    P.push(["Shapes around me", [
      C("What shape is a ball?", opt4("circle", ["square", "triangle", "star"]), "A ball is round like a circle."),
      C("What shape is a window?", opt4("square", ["circle", "triangle", "star"]), "A window is a square."),
      C("What shape is a slice of pizza?", opt4("triangle", ["circle", "square", "heart"]), "A pizza slice is a triangle."),
      C("What shape is a clock?", opt4("circle", ["square", "triangle", "heart"]), "A clock is a circle."),
      C("What shape is a book?", opt4("square", ["circle", "star", "heart"]), "A book looks like a square."),
      C("What shape is a kite in the sky?", opt4("triangle", ["circle", "heart", "square"]), "A kite can be a triangle."),
      C("What shape is a box?", opt4("square", ["circle", "triangle", "star"]), "A box has square faces."),
      C("What shape is the sun in a drawing?", opt4("circle", ["square", "triangle", "heart"]), "We draw the sun as a circle.")
    ]]);
    P.push(["Same or different", S.flatMap(([n, e]) => S.filter(x => x[0] !== n).slice(0, 2).map(([n2, e2]) =>
      T(`${e} and ${e2} are the same shape.`, false, `No: ${e} is a ${n} and ${e2} is a ${n2}.`)))]);
    P.push(["Count the shapes", [
      C(`How many circles? ⭕⭕⭕`, opt4("three", ["two", "four", "five"]), "There are three circles."),
      C(`How many squares? 🟦🟦`, opt4("two", ["one", "three", "four"]), "There are two squares."),
      C(`How many triangles? 🔺🔺🔺🔺`, opt4("four", ["three", "five", "two"]), "There are four triangles."),
      C(`How many stars? ⭐⭐⭐⭐⭐`, opt4("five", ["four", "three", "two"]), "There are five stars."),
      C(`How many hearts? ❤️`, opt4("one", ["two", "three", "four"]), "There is one heart.")
    ]]);
    P.push(["Shape and colour", [
      C("Which shape is red?", opt4("heart", ["square", "star", "triangle"]), "The heart here is red."),
      C("Which shape is yellow?", opt4("star", ["circle", "square", "heart"]), "The star here is yellow."),
      C("Which shape is blue?", opt4("square", ["circle", "star", "heart"]), "The square here is blue."),
      C("Which shape is a triangle?", opt4("🔺", ["⭕", "🟦", "⭐"]), "🔺 is the triangle."),
      C("Which shape is a star?", opt4("⭐", ["⭕", "🟦", "❤️"]), "⭐ is the star.")
    ]]);
    P.push(["My projects", [
      C("Which one goes in your school bag?", opt4("book", ["bed", "fridge", "sofa"]), "A book goes in the school bag."),
      C("Which one do we use to write?", opt4("pencil", ["spoon", "shoe", "cup"]), "We write with a pencil."),
      C("Which part of the face do we see with?", opt4("eyes", ["ears", "nose", "mouth"]), "We see with our eyes."),
      C("Which part of the face do we hear with?", opt4("ears", ["eyes", "nose", "mouth"]), "We hear with our ears."),
      C("Which part of the face do we smell with?", opt4("nose", ["eyes", "ears", "mouth"]), "We smell with our nose."),
      C("Who is in your family tree?", opt4("mother", ["teacher", "doctor", "driver"]), "Mother is in the family tree."),
      C("What do we sit on in the classroom?", opt4("chair", ["bed", "boat", "tree"]), "We sit on a chair."),
      C("What do we look at in the classroom?", opt4("board", ["fridge", "cup", "shoe"]), "We look at the board.")
    ]]);
    P.push(["First letter", S.map(([n, e]) => C(`What is the first letter of "${n}"?`, opt4(n[0].toUpperCase(), pick(ALPHA.filter(x => x !== n[0].toUpperCase()), 3)), `"${n}" starts with ${n[0].toUpperCase()}.`))]);
    P.push(["Count the shapes again", [["⭕", "circle"], ["🟦", "square"], ["🔺", "triangle"], ["⭐", "star"], ["❤️", "heart"]].flatMap(([e, n]) => [2, 3, 4, 5].map(k => C(`How many ${n}s? ${e.repeat(k)}`, opt4(numWord(k), NUM.filter(x => x[1] !== k).map(x => x[0])), `There are ${numWord(k)}.`)))]);
    P.push(["Which is not a shape?", [
      C("Which one is not a shape?", opt4("apple", ["circle", "square", "triangle"]), "An apple is a fruit, not a shape."),
      C("Which one is not a shape?", opt4("cat", ["star", "heart", "circle"]), "A cat is an animal, not a shape."),
      C("Which one is not a shape?", opt4("bus", ["square", "star", "triangle"]), "A bus is a vehicle, not a shape."),
      C("Which one is not a shape?", opt4("milk", ["heart", "circle", "square"]), "Milk is a drink, not a shape."),
      C("Which one is not a shape?", opt4("shoe", ["triangle", "star", "heart"]), "A shoe is clothes, not a shape."),
      C("Which one is not a shape?", opt4("book", ["circle", "square", "star"]), "A book is a thing, not a shape.")
    ]]);
    P.push(["Shapes and numbers", S.flatMap(([n, e]) => [1, 2, 3, 4, 5].slice(0, 4).map(k => C(`Count the ${n}s: ${e.repeat(k)}`, opt4(numWord(k), NUM.filter(x => x[1] !== k).map(x => x[0])), `There are ${numWord(k)}.`)))]);
    P.push(["Where do we see it?", [
      C("Where do we see a circle?", opt4("a clock", ["a pencil", "a shoe", "a cup of milk"]), "A clock is a circle."),
      C("Where do we see a triangle?", opt4("a pizza slice", ["a ball", "a book", "an apple"]), "A pizza slice is a triangle."),
      C("Where do we see a square?", opt4("a window", ["the sun", "a banana", "a cat"]), "A window is a square."),
      C("Where do we see a star?", opt4("in the sky at night", ["in a cup", "in a shoe", "in a bag"]), "Stars are in the night sky."),
      C("Where do we see a heart?", opt4("on a card for mom", ["on a bus", "in the sea", "in a pencil case"]), "We draw hearts on cards."),
      C("Which shape is round?", opt4("circle", ["square", "triangle", "star"]), "The circle is round."),
      C("Which shape has three sides?", opt4("triangle", ["circle", "square", "heart"]), "The triangle has three sides."),
      C("Which shape has four sides?", opt4("square", ["circle", "triangle", "star"]), "The square has four sides.")
    ]]);
    P.push(["Big challenge", []]);
    ensure(P, [...padGen(S.map(x => [x[0], x[1]]))], 130);
    registerLesson({
      id: "kg1-en-19", lang: "en", title: "Shapes: circle, square, star, heart, triangle",
      intro: "Five shapes: circle, square, star, heart and triangle. We find them everywhere. 🔷",
      sections: [
        { icon: "⭕", h: "The five shapes", html: "<p>circle ⭕ · square 🟦 · triangle 🔺 · star ⭐ · heart ❤️</p>" },
        { icon: "🔷", h: "Sides", html: "<p>A square has four sides, a triangle has three, a circle is round with no straight sides.</p>" },
        { icon: "🏫", h: "Projects", html: "<p>School bag, face parts, family tree, my classroom: we use our new words to talk about them.</p>" }
      ],
      terms: [{ t: "circle", d: "round shape ⭕" }, { t: "triangle", d: "three sides 🔺" }, { t: "heart", d: "love shape ❤️" }],
      levels: build(P)
    });
  })();
})();
