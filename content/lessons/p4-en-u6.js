/* p4-en-u6 (built by tools/monoasm.ps1) */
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
  const PRE = "p4-en-6", EN = true;
  const sum = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });
  const note = { icon: "ℹ️", h: "About this story", html: "<p><i>The Hundred Dresses</i> is a classic novel by Eleanor Estes. Below is a short summary in our own words — read the book in your English class for the full story.</p>" };

  // ===== 1) The beginning =====
  lesson(1, { title: "The story: the beginning", intro: "Meet Wanda, a quiet girl who says she has a hundred dresses at home. Why do the girls laugh? 👗",
    sections: [note, sum("Summary: the beginning", [
      "Wanda Petronski is a quiet girl in a school class. She lives in a poor part of town and wears the same faded blue dress every day.",
      "One day, some girls are talking about dresses. Wanda says she has <b>a hundred dresses</b> at home, all lined up in her closet.",
      "Peggy, a popular girl, starts asking Wanda every day: \"How many dresses did you say you had?\" The other girls laugh. Peggy's best friend, Maddie, feels uncomfortable, but she says nothing.",
      "Then, one day, Wanda doesn't come to school."])] }, [
    ["Who is the main character?", "Wanda Petronski", "Peggy|Maddie|the teacher", "The main character is {}."],
    ["What does Wanda wear every day?", "the same faded blue dress", "a new red dress|a uniform|a coat", "Wanda wears {} every day."],
    ["What does Wanda say she has at home?", "a hundred dresses", "a hundred dolls|a big dog|ten cats", "Wanda says she has {}."],
    ["Who asks Wanda about the dresses every day?", "Peggy", "Maddie|the teacher|Wanda's father", "{} asks Wanda every day."],
    ["How do the other girls react?", "they laugh", "they cry|they help her|they leave school", "The other girls {}."],
    ["Who is Peggy's best friend?", "Maddie", "Wanda|Jan|the teacher", "Peggy's best friend is {}."],
    ["How does Maddie feel about the teasing?", "uncomfortable", "very happy|proud|bored", "Maddie feels {}."],
    ["What does Maddie do?", "she says nothing", "she stops Peggy|she tells the teacher|she laughs loudest", "Maddie {}."],
    ["What happens at the end of the beginning?", "Wanda doesn't come to school", "Wanda wins a prize|Peggy moves away|the school closes", "At the end, {}."],
    ["Wanda is a ____ girl.", "quiet", "loud|rude|popular", "Wanda is a {} girl."],
    ["Peggy is a ____ girl in class.", "popular", "new|quiet|poor", "Peggy is a {} girl."],
    ["\"Faded\" means:", "lost its bright color", "brand new|very shiny|wet", "Faded means {}."],
    ["\"Tease\" means:", "laugh at someone to upset them", "help someone|praise someone|thank someone", "Tease means to {}."],
    ["\"Uncomfortable\" means:", "not feeling good or easy", "very happy|very rich|sleepy", "Uncomfortable means {}."],
    ["The opposite of \"quiet\" is:", "loud", "silent|calm|soft", "The opposite of quiet is {}."],
    ["The opposite of \"poor\" is:", "rich", "sad|old|weak", "The opposite of poor is {}."],
    ["The opposite of \"laugh\" is:", "cry", "smile|giggle|talk", "The opposite of laugh is {}."],
    ["Teasing makes people feel:", "sad and lonely", "happy|proud|excited", "Teasing makes people feel {}."],
    ["What should we do if we see someone teased?", "speak up and help", "laugh too|walk away and forget|join in", "We should {}."],
    ["The writer of the novel is:", "Eleanor Estes", "Goha|Aesop|Peggy", "The novel was written by {}."],
    ["\"A hundred\" is:", "100", "10|1,000|1,000,000", "A hundred is {}."],
    ["The story teaches us about:", "kindness and bullying", "cooking|space travel|football", "The story teaches us about {}."]
  ], [["tease", "to laugh at someone unkindly"], ["faded", "lost its bright color"], ["popular", "liked by many people"], ["uncomfortable", "not feeling good"], ["closet", "a cupboard for clothes"]]);

  // ===== 2) The middle =====
  lesson(2, { title: "The story: the middle", intro: "Wanda is gone. Then a drawing contest brings a big surprise! 🎨",
    sections: [note, sum("Summary: the middle", [
      "The school has a drawing contest. The girls must design dresses, and the boys must design motorboats.",
      "Wanda wins the girls' contest! She drew <b>one hundred</b> beautiful dress designs, each one different. The classroom is full of her colorful drawings.",
      "But Wanda is not there. The teacher reads a letter from Wanda's father: the family has moved to a big city, where people won't make fun of their name.",
      "Maddie feels very sorry. She understands that Wanda's hundred dresses were drawings. She wishes she had stopped Peggy."])] }, [
    ["What contest does the school have?", "a drawing contest", "a running race|a singing contest|a math quiz", "The school has {}."],
    ["What must the girls design?", "dresses", "motorboats|houses|cars", "The girls must design {}."],
    ["What must the boys design?", "motorboats", "dresses|shoes|hats", "The boys must design {}."],
    ["Who wins the girls' contest?", "Wanda", "Peggy|Maddie|the teacher", "{} wins the girls' contest."],
    ["How many dress designs did Wanda draw?", "one hundred", "ten|two|a thousand", "Wanda drew {} designs."],
    ["Each of Wanda's designs was:", "different", "the same|black and white|very small", "Each design was {}."],
    ["Why can't Wanda get her prize?", "her family moved away", "she is sleeping|she lost her drawings|she is on a trip", "Wanda isn't there because {}."],
    ["Who wrote the letter the teacher reads?", "Wanda's father", "Peggy|Maddie|the principal", "{} wrote the letter."],
    ["Where did Wanda's family move?", "to a big city", "to a farm|to the sea|to the desert", "Wanda's family moved {}."],
    ["Why did the family move?", "so people won't make fun of their name", "for a bigger dog|to buy dresses|to find a beach", "They moved {}."],
    ["What does Maddie understand?", "the hundred dresses were drawings", "Wanda was lying about everything|Peggy won|the teacher was angry", "Maddie understands that {}."],
    ["How does Maddie feel?", "very sorry", "proud|happy|bored", "Maddie feels {}."],
    ["Maddie wishes she had:", "stopped Peggy", "laughed more|won the contest|moved away", "Maddie wishes she had {}."],
    ["\"Contest\" means:", "a competition", "a party|a lesson|a holiday", "A contest is {}."],
    ["\"Design\" means:", "draw a plan of something", "eat|break|sell", "Design means to {}."],
    ["\"Make fun of\" means:", "laugh at someone unkindly", "help|thank|praise", "Make fun of means to {}."],
    ["\"Sorry\" here means:", "sad about something wrong you did", "very happy|very rich|tired", "Sorry means {}."],
    ["The past of \"draw\" is:", "drew", "drawed|draws|drawn", "The past of draw is {}."],
    ["The past of \"win\" is:", "won", "winned|wins|winning", "The past of win is {}."],
    ["Wanda's drawings show she is:", "talented", "lazy|rude|careless", "Wanda's drawings show she is {}."],
    ["\"Talented\" means:", "very good at something", "very loud|very poor|very slow", "Talented means {}."],
    ["The classroom was full of Wanda's:", "colorful drawings", "old shoes|letters|toys", "The classroom was full of Wanda's {}."]
  ], [["contest", "a competition"], ["design", "to draw a plan"], ["make fun of", "to laugh at unkindly"], ["talented", "very good at something"], ["sorry", "feeling sad about a wrong act"]]);

  // ===== 3) The end =====
  lesson(3, { title: "The story: the end", intro: "Can Maddie and Peggy say sorry to Wanda? The ending teaches a big lesson. 💌",
    sections: [note, sum("Summary: the end", [
      "Maddie and Peggy go to Wanda's old house, but it is empty. So they write a friendly letter to Wanda.",
      "At Christmas, Wanda writes back to the class. She says the girls can keep her drawings, and she gives one to Peggy and one to Maddie.",
      "At home, Maddie and Peggy look carefully at their drawings. Each dress looks like… Maddie and Peggy! Wanda drew them on purpose. She liked them after all.",
      "Maddie decides that she will never stand by and say nothing when someone is being teased again."]),
      { icon: "💡", h: "Big ideas", html: "<p>Be kind. Don't judge people by their clothes. If someone is bullied, speak up!</p>" }] }, [
    ["Where do Maddie and Peggy go?", "to Wanda's old house", "to the zoo|to a shop|to the beach", "They go {}."],
    ["What do they find?", "the house is empty", "Wanda is waiting|a party|a new family", "They find {}."],
    ["What do they decide to do?", "write a friendly letter to Wanda", "forget Wanda|tease someone else|move away", "They decide to {}."],
    ["When does Wanda write back?", "at Christmas", "the next morning|in summer|never", "Wanda writes back {}."],
    ["What does Wanda let the girls keep?", "her drawings", "her dress|her shoes|her books", "Wanda lets them keep {}."],
    ["Who gets a special drawing?", "Peggy and Maddie", "only the teacher|the boys|nobody", "{} get a special drawing."],
    ["The dresses in their drawings look like:", "Maddie and Peggy", "the teacher|Wanda's father|princesses from books", "The dresses look like {}."],
    ["This shows that Wanda:", "liked them after all", "was angry forever|forgot them|wanted revenge", "This shows that Wanda {}."],
    ["What does Maddie decide?", "never to stay silent when someone is teased", "to tease more|to stop drawing|to move away", "Maddie decides {}."],
    ["The main lesson of the story:", "be kind and speak up against bullying", "dresses are expensive|drawing is boring|letters are slow", "The lesson: {}."],
    ["\"On purpose\" means:", "deliberately, not by accident", "by mistake|quickly|sadly", "On purpose means {}."],
    ["\"Stand by\" here means:", "watch and do nothing", "help a lot|run away|sit down", "Stand by means {}."],
    ["\"Bullying\" means:", "hurting or scaring someone again and again", "helping someone|playing fairly|sharing", "Bullying means {}."],
    ["\"Judge\" people by their clothes means:", "decide what they are like from their clothes", "wash their clothes|buy them clothes|sew clothes", "To judge by clothes means to {}."],
    ["The opposite of \"empty\" is:", "full", "clean|quiet|old", "The opposite of empty is {}."],
    ["The opposite of \"friendly\" is:", "unfriendly", "kind|nice|helpful", "The opposite of friendly is {}."],
    ["The past of \"write\" is:", "wrote", "writed|writes|written", "The past of write is {}."],
    ["The past of \"give\" is:", "gave", "gived|gives|given", "The past of give is {}."],
    ["How did Wanda show forgiveness?", "she gave them drawings", "she sent an angry letter|she ignored them|she came back to tease", "Wanda showed forgiveness when {}."],
    ["\"Forgive\" means:", "stop being angry with someone", "punish|forget your name|shout", "Forgive means to {}."],
    ["What would you do if a classmate is teased?", "tell them to stop and tell a teacher", "laugh|join in|walk away and say nothing", "I would {}."],
    ["A good title for the ending:", "Wanda's Gift", "The Lost Shoe|The Football Match|The Big Storm", "A good title is {}."]
  ], [["on purpose", "done deliberately"], ["forgive", "stop being angry with someone"], ["bullying", "hurting someone again and again"], ["stand by", "watch and do nothing"], ["judge", "decide what someone is like"]]);
})();
