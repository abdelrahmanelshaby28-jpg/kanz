/* p1-en-u5 (built by tools/monoasm.ps1) */
(() => {
  // ---------- مولّد أسئلة من معلومات ثنائية اللغة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
  const LV = {
    ar: ["نبدأ معًا", "نفكّر", "نتذكّر", "عالم صغير", "نلاحظ", "نجرّب", "نستنتج", "بطل العلوم", "عبقري", "التحدي الكبير"],
    en: ["Warm up", "Think", "Remember", "Little scientist", "Observe", "Explore", "Conclude", "Science hero", "Genius", "Big challenge"]
  };
  // F: [[q, answer, "w1|w2|w3", "sentence with {}"] (ar), [same] (en)]
  // K: [[term, definition] (ar), [term, definition] (en)]
  function build(F, K, L) {
    const en = L === 1, mc = [], fill = [], tr = [], fa = [];
    F.forEach(p => {
      const [q, a, w, s] = p, ws = w.split("|"), o = [a, ...ws], line = s.replace("{}", a);
      mc.push(C(q, o, line));
      fill.push(C((en ? "Complete: " : "أكمل: ") + s.replace("{}", "....."), o, line));
      tr.push(T(line, true, line));
      fa.push(T(s.replace("{}", ws[0]), false, (en ? "False. Correct: " : "خطأ، والصواب: ") + line));
    });
    const ks = K;
    ks.forEach(([t, d], i) => {
      const od = shuf(ks.filter((_, j) => j !== i)).slice(0, 3);
      mc.push(C(en ? `What does "${t}" mean?` : `ما معنى «${t}»؟`, [d, ...od.map(x => x[1])], `${t}: ${d}`));
      mc.push(C(en ? `Which term means: ${d}?` : `ما المصطلح الذي يعني: ${d}؟`, [t, ...od.map(x => x[0])], `${t}: ${d}`));
      tr.push(T(`${t}: ${d}`, true, ""));
      fa.push(T(`${t}: ${od[0][1]}`, false, `${t}: ${d}`));
    });
    const seen = new Set();
    const pool = [...shuf(mc), ...shuf(fill), ...shuf(tr.concat(fa))].filter(q => !seen.has(q.q) && seen.add(q.q));
    // اختيار متوازن: كل مستوى فيه خليط، والأسهل في البداية
    const lv = [];
    for (let i = 0; i < 10; i++) lv.push({ name: LV[en ? "en" : "ar"][i], questions: [] });
    const take = pool.slice(0, 100);
    take.forEach((q, k) => lv[Math.floor(k / 10)].questions.push(q));
    lv.forEach(l => { l.questions = shuf(l.questions); });
    return lv;
  }
  // lesson(n, {title, intro, sections}, facts [q,a,"w1|w2|w3","sentence {}"], terms [t,d]) → PRE + "-" + n
  function lesson(n, d, F, K) {
    const id = PRE + "-" + n;
    seed = hash(id);
    registerLesson({ id, lang: EN ? "en" : undefined, title: d.title, intro: d.intro, sections: d.sections,
      terms: K.map(k => ({ t: k[0], d: k[1] })), levels: build(F, K, EN ? 1 : 0) });
  }
  const PRE = "p1-en-5", EN = true;
  // ===== 1) Welcome to the farm =====
  lesson(1, { title: "Welcome to the farm", intro: "Moo! Baa! Cluck! Let's visit the farm animals! 🐄🐑🐔",
    sections: [{ icon: "🚜", h: "Farm animals", html: "<p>🐄 cow · 🐑 sheep · 🐐 goat · 🐔 chicken · 🐴 horse · 🦆 duck · 🐷 pig · 🐰 rabbit · 🐱 cat · 🐶 dog</p><p>The cow says <b>moo</b>. The sheep says <b>baa</b>. The duck says <b>quack</b>.</p>" }] }, [
    ["A cow says:", "moo", "baa|quack|cluck", "A cow says {}."],
    ["A sheep says:", "baa", "moo|oink|woof", "A sheep says {}."],
    ["A duck says:", "quack", "moo|neigh|meow", "A duck says {}."],
    ["A chicken says:", "cluck", "baa|quack|moo", "A chicken says {}."],
    ["A pig says:", "oink", "moo|baa|quack", "A pig says {}."],
    ["A horse says:", "neigh", "oink|baa|quack", "A horse says {}."],
    ["A dog says:", "woof", "meow|moo|baa", "A dog says {}."],
    ["A cat says:", "meow", "woof|oink|neigh", "A cat says {}."],
    ["We get milk from a:", "cow 🐄", "chicken 🐔|horse 🐴|duck 🦆", "We get milk from a {}."],
    ["We get eggs from a:", "chicken 🐔", "cow 🐄|sheep 🐑|pig 🐷", "We get eggs from a {}."],
    ["We get wool from a:", "sheep 🐑", "duck 🦆|cow 🐄|horse 🐴", "We get wool from a {}."],
    ["We ride a:", "horse 🐴", "chicken 🐔|duck 🦆|rabbit 🐰", "We ride a {}."],
    ["It swims in the pond on the farm:", "duck 🦆", "cow 🐄|goat 🐐|pig 🐷", "A {} swims in the pond."],
    ["A rabbit likes to eat:", "carrots 🥕", "fish 🐟|meat 🍖|cake 🎂", "A rabbit likes to eat {}."],
    ["The person who works on a farm is a:", "farmer 👨‍🌾", "doctor|pilot|teacher", "A person who works on a farm is a {}."],
    ["The farmer drives a:", "tractor 🚜", "plane ✈️|ship 🚢|rocket 🚀", "The farmer drives a {}."],
    ["A baby chicken is a:", "chick 🐤", "calf|lamb|puppy", "A baby chicken is a {}."],
    ["A baby sheep is a:", "lamb", "chick|kitten|puppy", "A baby sheep is a {}."],
    ["A baby cow is a:", "calf", "lamb|chick|foal", "A baby cow is a {}."],
    ["\"I can see a ___.\" 🐐", "goat", "cow|pig|duck", "I can see a {}."],
    ["\"How many ducks?\" 🦆🦆🦆🦆 — \"___ ducks.\"", "Four", "Three|Five|Two", "{} ducks."],
    ["Farm animals live on a:", "farm", "moon|ship|bus", "Farm animals live on a {}."]
  ], [
    ["farm", "a place with animals and crops"],
    ["farmer", "a person who works on a farm"],
    ["cow", "an animal that gives us milk"],
    ["chicken", "a bird that gives us eggs"],
    ["sheep", "an animal that gives us wool"]
  ]);

  // ===== 3) Numbers 6 to 10 =====
  lesson(3, { title: "Numbers 6 to 10", intro: "Let's keep counting: six, seven, eight, nine, ten! 🔟",
    sections: [{ icon: "🔢", h: "Count with me", html: "<p>6 six · 7 seven · 8 eight · 9 nine · 10 ten</p><p><b>There are 6 pencils.</b> · <b>How many cats? — Ten cats.</b></p>" }] }, [
    ["How many? 🍎🍎🍎🍎🍎🍎", "six", "five|seven|eight", "There are {} apples."],
    ["How many? ⭐⭐⭐⭐⭐⭐⭐", "seven", "six|eight|nine", "There are {} stars."],
    ["How many? 🐟🐟🐟🐟🐟🐟🐟🐟", "eight", "seven|nine|six", "There are {} fish."],
    ["How many? 🎈🎈🎈🎈🎈🎈🎈🎈🎈", "nine", "eight|ten|seven", "There are {} balloons."],
    ["How many? 🐱🐱🐱🐱🐱🐱🐱🐱🐱🐱", "ten", "nine|eight|seven", "There are {} cats."],
    ["The number 6 is:", "six", "seven|nine|eight", "6 is {}."],
    ["The number 7 is:", "seven", "six|eight|ten", "7 is {}."],
    ["The number 8 is:", "eight", "nine|seven|six", "8 is {}."],
    ["The number 9 is:", "nine", "six|ten|eight", "9 is {}."],
    ["The number 10 is:", "ten", "nine|seven|eight", "10 is {}."],
    ["What comes after six?", "seven", "five|eight|nine", "After six comes {}."],
    ["What comes after nine?", "ten", "eight|seven|six", "After nine comes {}."],
    ["What comes before eight?", "seven", "nine|six|ten", "Before eight comes {}."],
    ["What comes before ten?", "nine", "eight|seven|six", "Before ten comes {}."],
    ["Two hands have ___ fingers. 🖐️🖐️", "ten", "five|eight|nine", "Two hands have {} fingers."],
    ["A spider has ___ legs. 🕷️", "eight", "six|ten|four", "A spider has {} legs."],
    ["An insect has ___ legs. 🐜", "six", "eight|ten|four", "An insect has {} legs."],
    ["A week has ___ days.", "seven", "six|eight|ten", "A week has {} days."],
    ["five + five =", "ten", "nine|eight|six", "Five plus five is {}."],
    ["five + one =", "six", "seven|five|four", "Five plus one is {}."],
    ["ten − one =", "nine", "eight|ten|seven", "Ten minus one is {}."],
    ["\"There ___ six pencils.\"", "are", "is|am|be", "There {} six pencils."]
  ], [
    ["six", "6"],
    ["seven", "7"],
    ["eight", "8"],
    ["nine", "9"],
    ["ten", "10"]
  ]);
})();
