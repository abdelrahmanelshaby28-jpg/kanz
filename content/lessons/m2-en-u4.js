/* m2-en-u4 (built by tools/monoasm.ps1) */
(() => {
  // ---------- مولّد أسئلة من معلومات ثنائية اللغة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const C = (q, o, e) => ({ q, o, a: 0, e: e || "" });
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
  const PRE = "m2-en-4", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) A journey through art =====
  lesson(1, { title: "A journey through art", intro: "Art lets us express feelings and ideas without words. Let's visit a gallery! 🎨🖼️",
    sections: [story("Text (written by Kanz): A visit to the gallery", [
      "Last week, Noor visited an art gallery in Zamalek, Cairo. The gallery was filled with colourful paintings and different kinds of sculptures.",
      "Some sculptures were made of smooth stone, others of metal or wood. One large painting showed fishermen on Lake Nasser at sunset.",
      "A guide explained that every artwork has a message. Artists use colour, shape and materials to share feelings and ideas.",
      "Noor learned that creativity is an important life skill — not just for artists, but for scientists, engineers and everyone."]),
      { icon: "🎨", h: "Art words", html: "<p><b>gallery</b> (a place to show art), <b>exhibition</b>, <b>painting</b>, <b>sculpture</b>, <b>sculptor</b>, <b>portrait</b>, <b>landscape</b>, <b>artwork</b>, <b>canvas</b>, <b>brush</b>, <b>creativity</b>, <b>imagination</b>.</p><p class=\"pg\">📄 Page 59</p>" }] }, [
    ["Where did Noor see the art?", "in a gallery in Zamalek", "in a museum in Aswan|at the beach|at school only", "Noor saw the art {}."],
    ["The gallery was filled with colourful paintings and:", "sculptures", "cars|animals|books only", "The gallery had paintings and {}."],
    ["Some sculptures were made of:", "smooth stone", "paper|ice|sugar", "Some sculptures were made of {}."],
    ["One painting showed fishermen on:", "Lake Nasser", "the Red Sea|the Thames|Lake Victoria", "One painting showed fishermen on {}."],
    ["The guide said every artwork has a:", "message", "price tag only|frame only|signature only", "Every artwork has a {}."],
    ["Artists use colour, shape and ___ to share ideas.", "materials", "noise|smells|numbers only", "Artists use colour, shape and {}."],
    ["Noor learned that ___ is an important life skill.", "creativity", "laziness|copying|shouting", "{} is an important life skill."],
    ["A place where art is shown:", "gallery", "garage|kitchen|stadium", "A place to show art is a {}."],
    ["A 3D work of art made of stone, metal or wood:", "sculpture", "painting|poem|song", "A 3D artwork is a {}."],
    ["A person who makes sculptures:", "sculptor", "painter|singer|pilot", "A person who makes sculptures is a {}."],
    ["A painting of a person is a:", "portrait", "landscape|still life|map", "A painting of a person is a {}."],
    ["A painting of nature and the countryside is a:", "landscape", "portrait|cartoon|selfie", "A painting of nature is a {}."],
    ["Painters paint on a:", "canvas", "pillow|plate|window only", "Painters paint on a {}."],
    ["A painter uses a ___ to apply paint.", "brush", "spoon|hammer|key", "A painter uses a {}."],
    ["A public show of artworks is an:", "exhibition", "examination|explosion|expedition", "A public show of artworks is an {}."],
    ["The opposite of \"imagination\" is:", "reality", "dream|fantasy|creativity", "The opposite of imagination is {}."],
    ["The opposite of \"smooth\" is:", "rough", "soft|flat|shiny", "The opposite of smooth is {}."],
    ["\"Noor ___ an art gallery last week.\" (visit)", "visited", "visits|is visiting|visit", "Noor {} an art gallery last week."],
    ["\"The sculptures ___ of smooth stone.\" (make, passive)", "were made", "made|was made|are making", "The sculptures {} of smooth stone."],
    ["Creativity is useful for scientists and:", "engineers", "nobody|only artists|only singers", "Creativity is useful for scientists and {}."],
    ["\"Showcase\" means to:", "show something proudly", "hide|break|sell cheaply", "To showcase means to {}."],
    ["Art can express feelings:", "without words", "only with words|never|only in English", "Art can express feelings {}."]
  ], [
    ["gallery", "a place where art is shown"],
    ["sculpture", "a 3D artwork made of stone, metal or wood"],
    ["portrait", "a picture of a person"],
    ["exhibition", "a public show of artworks"],
    ["creativity", "the ability to make new and original things"]
  ]);

  // ===== 2) Although, because and but =====
  lesson(2, { title: "Although, because and but", intro: "Join ideas that show contrast and reason with although, because, but and despite! 🔗",
    sections: [{ icon: "🔗", h: "Linking words", html: "<ul><li><b>because</b> (reason): <i>He didn't win the race <b>because</b> he hurt his knee.</i></li><li><b>but</b> (contrast, middle of the sentence): <i>He is rich, <b>but</b> he is unhappy.</i></li><li><b>although</b> (contrast + subject + verb): <i><b>Although</b> she woke up early, she missed the bus.</i></li><li><b>despite / in spite of</b> + noun or verb-ing: <i><b>Despite</b> the rain, we went out. <b>In spite of</b> studying hard, he failed.</i></li><li><b>so</b> (result): <i>It was late, <b>so</b> we went home.</i></li></ul><p class=\"pg\">📄 Page 61</p>" }, { icon: "📘", h: "Language in Use — page 62", html: "<p><b>Language in Use</b> — page 62:</p><p>5) Fill in the spaces using because, so, but, or although: 1. I failed my first test, so I didn\'t give up. 2. Although he was afraid of speaking, he still gave the presentation. 3. He showed great effort, so the teacher was proud of him. 4. I was nervous because it was my first time on stage. 5. She got high marks although the exam was difficult.</p><p>6) Choose the correct answer from a, b, c or d: 1. I felt tired because I went to bed early. 2. Rahma was smiling although she isn\'t feeling well. 3. Omar didn\'t study, so he failed the test. 4. Malik wanted to go out although it was raining.</p><p>7) Join the two sentences using the words in the box below: but, Although, because, so: 1. I was hungry. I made a sandwich. 2. Basem felt sick. He went to school. 3. Rodayna stayed home. She was unwell. 4. They were nervous. They behaved quietly.</p><p><b>Tip</b> — Connectors: use connectors to show cause, result, or contrast. Cause: I didn\'t give up because I believed in myself. Result: I worked hard, so I improved my skills. Contrast: I was tired, but I kept trying. Although I was tired, I kept trying. I kept trying although I was tired.</p>" }] }, [
    ["\"She passed the final exam ___ she studied hard.\"", "because", "although|but|despite", "She passed the exam {} she studied hard."],
    ["\"He is rich, ___ he is unhappy.\"", "but", "because|so|despite", "He is rich, {} he is unhappy."],
    ["\"___ she woke up early, she didn't catch the bus.\"", "Although", "Because|So|Despite of", "{} she woke up early, she didn't catch the bus."],
    ["\"He didn't win the race ___ he hurt his knee.\"", "because", "although|but|despite", "He didn't win the race {} he hurt his knee."],
    ["\"___ he was afraid of speaking, he still gave the presentation.\"", "Although", "Despite|Because|But", "{} he was afraid of speaking, he still gave the presentation."],
    ["\"It was late, ___ we went home.\"", "so", "although|despite|because of", "It was late, {} we went home."],
    ["\"because\" shows:", "reason", "contrast|time|place", "Because shows {}."],
    ["\"although\" shows:", "contrast", "reason|result|place", "Although shows {}."],
    ["\"so\" shows:", "result", "contrast|reason|purpose only", "So shows {}."],
    ["\"despite\" is followed by:", "a noun or verb-ing", "a subject and a verb|nothing|to + verb", "Despite is followed by {}."],
    ["\"although\" is followed by:", "a subject and a verb", "only a noun|verb-ing only|nothing", "Although is followed by {}."],
    ["Rewrite with although: \"He is rich, but he is unhappy.\"", "Although he is rich, he is unhappy.", "Although he is rich, but he is unhappy.|Although rich he unhappy.|Although he is unhappy, he is rich.", "Rewrite: {}"],
    ["Rewrite with because: \"He didn't win the race. He hurt his knee.\"", "He didn't win the race because he hurt his knee.", "He hurt his knee because he didn't win the race.|Because he didn't win, he hurt his knee.|He didn't win the race but he hurt his knee.", "Rewrite: {}"],
    ["Rewrite with despite: \"Although I was tired, I kept trying.\"", "Despite being tired, I kept trying.", "Despite I was tired, I kept trying.|Despite of tired I kept trying.|Despite I kept trying, I was tired.", "Rewrite: {}"],
    ["\"In spite ___ studying hard, he failed.\"", "of", "to|for|with", "In spite {} studying hard, he failed."],
    ["\"I was nervous ___ it was my first time on stage.\"", "because", "although|but|despite", "I was nervous {} it was my first time on stage."],
    ["\"The museum was crowded, ___ we enjoyed it.\"", "but", "because|so|despite", "The museum was crowded, {} we enjoyed it."],
    ["\"___ being tired, she finished her painting.\"", "Despite", "Although|Because|So", "{} being tired, she finished her painting."],
    ["\"I felt tired, ___ I went to bed early.\"", "so", "although|despite|because of", "I felt tired, {} I went to bed early."],
    ["Which sentence is correct?", "Although it rained, we played.", "Although it rained, but we played.|Despite it rained, we played.|Although of the rain, we played.", "Correct: {}"],
    ["\"because of\" is followed by:", "a noun", "a subject and verb|nothing|to + verb", "Because of is followed by {}."],
    ["\"She got high marks ___ the exam was difficult.\"", "although", "because|so|because of", "She got high marks {} the exam was difficult."]
  ], [
    ["because", "linker that gives a reason"],
    ["although", "linker for contrast + subject + verb"],
    ["despite", "linker for contrast + noun or -ing"],
    ["but", "linker joining two contrasting ideas"],
    ["so", "linker that shows a result"]
  ]);

  // ===== 3) An adventure story =====
  lesson(3, { title: "An adventure story", intro: "Read an original Kanz adventure story and learn the parts of a good adventure tale! 🏝️🗺️",
    sections: [story("Story (written by Kanz): The Island of Echoes", [
      "Three friends — Adam, Mona and Tarek — were sailing near the Red Sea coast when their small boat's engine stopped. The current carried them to a tiny island that was not on their map.",
      "On the island they found a cave with strange drawings of boats and stars. Whenever they shouted, the cave answered with long echoes. Mona noticed that the drawings showed the stars of the north.",
      "Although they were scared, they worked together: Tarek fixed the engine with tools from the boat, Adam collected water, and Mona used the stars to find the way back at night.",
      "When they reached the shore, they told their families everything. They learned that friendship grows stronger through cooperation."]),
      { icon: "🧩", h: "Parts of an adventure story", html: "<ul><li><b>Setting</b>: where and when.</li><li><b>Characters</b>: who.</li><li><b>Problem</b>: something goes wrong.</li><li><b>Rising action</b>: the characters try to solve it.</li><li><b>Climax</b>: the most exciting moment.</li><li><b>Resolution</b>: how it ends.</li></ul><p class=\"pg\">📄 Page 63</p>" }] }, [
    ["How many friends are in the story?", "three", "two|four|five", "There are {} friends."],
    ["Where were the friends sailing?", "near the Red Sea coast", "on the Nile in Cairo|in the Atlantic|on Lake Nasser", "They were sailing {}."],
    ["What stopped working?", "the boat's engine", "their phones|the radio only|the sail", "{} stopped working."],
    ["The current carried them to:", "a tiny island", "Alexandria|a big port|the desert", "The current carried them to {}."],
    ["The island was not on their:", "map", "phone|boat|list", "The island was not on their {}."],
    ["In the cave they found drawings of:", "boats and stars", "cars and planes|animals only|people dancing", "The drawings showed {}."],
    ["When they shouted, the cave answered with:", "echoes", "music|lights|water", "The cave answered with {}."],
    ["Who fixed the engine?", "Tarek", "Mona|Adam|a fisherman", "{} fixed the engine."],
    ["Who collected water?", "Adam", "Mona|Tarek|nobody", "{} collected water."],
    ["Mona used ___ to find the way back.", "the stars", "a GPS|the sun at noon|a compass app", "Mona used {} to find the way back."],
    ["The lesson of the story is that friendship grows stronger through:", "cooperation", "competition|silence|luck", "Friendship grows stronger through {}."],
    ["\"Although they were scared, they worked together\" shows:", "contrast", "reason|result|time", "This sentence shows {}."],
    ["Where and when a story happens is the:", "setting", "climax|resolution|title", "Where and when is the {}."],
    ["The most exciting moment of a story is the:", "climax", "setting|introduction|title", "The most exciting moment is the {}."],
    ["How a story ends is the:", "resolution", "problem|setting|climax", "How a story ends is the {}."],
    ["The people in a story are the:", "characters", "settings|plots|readers", "The people in a story are the {}."],
    ["A repeated sound bouncing back is an:", "echo", "engine|island|anchor", "A sound bouncing back is an {}."],
    ["Moving water in the sea that carries things is a:", "current", "cave|shore|map", "Moving sea water is a {}."],
    ["The land along the edge of the sea is the:", "shore", "cave|sky|engine", "The edge of the sea is the {}."],
    ["\"Cooperation\" means:", "working together", "fighting|working alone|giving up", "Cooperation means {}."],
    ["The story is told in the:", "past simple", "present continuous|future|imperative", "The story is told in the {}."],
    ["This adventure story was written by:", "Kanz", "Mona|a ship captain|Adam", "This story was written by {}."]
  ], [
    ["adventure", "an exciting and unusual experience"],
    ["setting", "where and when a story happens"],
    ["climax", "the most exciting part of a story"],
    ["resolution", "how the problem in a story is solved"],
    ["cooperation", "working together"]
  ]);
})();
