/* m3-en-u2 (built by tools/monoasm.ps1) */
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
  const PRE = "m3-en-2", EN = true;
  const story = (t, ps) => ({ icon: "📖", h: t, html: ps.map(p => `<p>${p}</p>`).join("") });

  // ===== 1) Talking with family =====
  lesson(1, { title: "Talking with family", intro: "Good communication makes families closer. How can we talk and listen better at home? 🏠💬",
    sections: [story("Text (written by Kanz): The family dinner rule", [
      "In the Hassan family, everyone used to eat dinner in front of their phones. Nobody talked, and small problems turned into big arguments.",
      "Last year, the parents suggested a new rule: no phones at the dinner table. At first the children complained, but soon they started sharing stories about their day, telling jokes and asking for advice.",
      "Mrs Hassan says, \"When we listen to each other, we understand each other.\" Now the family also has a weekly meeting on Fridays to plan trips and solve problems together."]),
      { icon: "🔤", h: "Grammar: should / ought to / had better", html: "<p>For advice: <i>You <b>should</b> listen carefully. You <b>ought to</b> respect your parents' opinion.</i> Strong advice or warning: <i>You <b>had better</b> apologise.</i> All are followed by the base verb (ought <b>to</b> + verb).</p><p class=\"pg\">📄 Page 28</p>" }] }, [
    ["Before the new rule, the Hassan family ate dinner in front of their:", "phones", "books|windows|TV only", "They ate in front of their {}."],
    ["Without talking, small problems turned into big:", "arguments", "parties|trips|gifts", "Small problems became big {}."],
    ["The new rule was:", "no phones at the dinner table", "no dinner on Fridays|phones only at dinner|no talking", "The rule was {}."],
    ["At first the children:", "complained", "celebrated|cried all night|left home", "At first the children {}."],
    ["Soon the family started sharing:", "stories about their day", "their phones|their money|their clothes", "They started sharing {}."],
    ["Mrs Hassan says listening helps us:", "understand each other", "argue more|forget problems|sleep", "Listening helps us {}."],
    ["The family has a weekly meeting on:", "Fridays", "Mondays|Wednesdays|Sundays", "Their meeting is on {}."],
    ["At the weekly meeting they plan trips and:", "solve problems together", "buy phones|watch films only|do homework only", "They plan trips and {}."],
    ["\"You ___ listen carefully.\" (advice)", "should", "should to|ought|had", "You {} listen carefully."],
    ["\"You ought ___ respect their opinion.\"", "to", "-|for|at", "You ought {} respect their opinion."],
    ["\"You had better ___ now.\" (apologise)", "apologise", "to apologise|apologising|apologised", "You had better {} now."],
    ["\"Had better\" is used for:", "strong advice or a warning", "past habits|future plans only|polite requests", "\"Had better\" is for {}."],
    ["An angry disagreement is an:", "argument", "agreement|appointment|achievement", "An angry disagreement is an {}."],
    ["To say you are not happy about something is to:", "complain", "compliment|complete|compare", "Saying you're unhappy is to {}."],
    ["Exchanging ideas and feelings with others is:", "communication", "competition|construction|celebration", "Exchanging ideas is {}."],
    ["The opposite of \"argue\" is:", "agree", "disagree|fight|quarrel", "The opposite of argue is {}."],
    ["Something that happens once every week is:", "weekly", "daily|yearly|monthly", "Every week is {}."],
    ["A good family listener:", "pays attention without interrupting", "looks at the phone|talks all the time|leaves the room", "A good listener {}."],
    ["The phone rule helped the family become:", "closer", "farther apart|angrier|quieter forever", "The rule made them {}."],
    ["\"Why don't we turn off our phones?\" is a:", "suggestion", "complaint|warning|order", "This sentence is a {}."],
    ["To ask someone what you should do is to ask for:", "advice", "money|directions only|permission only", "Asking what to do is asking for {}."],
    ["The main idea of the text:", "how talking and listening brought a family closer", "how to cook dinner|the best phones|a Friday trip", "The main idea is {}."]
  ], [
    ["communication", "sharing ideas and feelings"],
    ["argument", "an angry disagreement"],
    ["complain", "to say you are unhappy about something"],
    ["had better", "used for strong advice"],
    ["suggestion", "an idea you offer"]
  ]);

  // ===== 2) Good friends =====
  lesson(2, { title: "Good friends", intro: "What makes a good friend? Loyalty, kindness and honesty! 🤝",
    sections: [story("Text (written by Kanz): A friend in need", [
      "Salma and Nada have been best friends since primary school. They don't always agree, but they always respect each other.",
      "Last term Nada broke her leg and couldn't come to school for a month. Salma visited her every afternoon, brought her the lessons and explained the hard parts of maths.",
      "When Nada returned, she had passed all her tests. \"A friend in need is a friend indeed,\" she told Salma. \"Thanks for being there for me.\""]),
      { icon: "🔤", h: "Grammar: present perfect with for / since", html: "<p><b>have/has + past participle</b> for situations that started in the past and continue now. <b>for</b> + a period (for three years), <b>since</b> + a starting point (since 2020, since primary school): <i>They have been friends since primary school.</i></p><p class=\"pg\">📄 Page 30</p>" }] }, [
    ["Salma and Nada have been friends since:", "primary school", "last week|university|yesterday", "They have been friends since {}."],
    ["Even when they disagree, they always:", "respect each other", "shout|stop talking|fight", "They always {}."],
    ["Nada couldn't come to school because she:", "broke her leg", "moved abroad|was on holiday|lost her bag", "Nada couldn't come because she {}."],
    ["Nada was away from school for:", "a month", "a day|a year|a week", "She was away for {}."],
    ["Salma visited Nada every:", "afternoon", "morning only|weekend only|year", "Salma visited every {}."],
    ["Salma explained the hard parts of:", "maths", "art|PE|music", "She explained {}."],
    ["When Nada returned she had:", "passed all her tests", "failed everything|changed schools|forgotten Salma", "When she returned she had {}."],
    ["\"A friend in need is a friend indeed\" means:", "a true friend helps when you have problems", "friends need money|friends are always busy|friends are never needed", "The saying means {}."],
    ["\"They have been friends ___ primary school.\"", "since", "for|from now|during", "They have been friends {} primary school."],
    ["\"I have known her ___ five years.\"", "for", "since|from|at", "I have known her {} five years."],
    ["\"She has ___ here since 2022.\" (live)", "lived", "live|living|lives", "She has {} here since 2022."],
    ["\"We ___ been classmates for two years.\"", "have", "has|are|did", "We {} been classmates for two years."],
    ["We use \"since\" with:", "a starting point in time", "a period of time|a place|a person", "\"Since\" goes with {}."],
    ["Staying faithful to a friend is:", "loyalty", "royalty|loneliness|laziness", "Staying faithful is {}."],
    ["To be there for someone means to:", "support them", "ignore them|leave them|argue with them", "Being there means to {}."],
    ["The opposite of \"loyal\" is:", "disloyal", "faithful|true|devoted", "The opposite of loyal is {}."],
    ["Your closest friend is your:", "best friend", "classmate only|neighbour only|enemy", "Your closest friend is your {}."],
    ["Salma's actions show she is:", "caring and loyal", "selfish|lazy|unkind", "Salma is {}."],
    ["A period of study at school is a:", "term", "team|test|ticket", "A period of study is a {}."],
    ["Bringing Nada the lessons helped her:", "keep up with her studies", "miss more lessons|forget maths|leave school", "It helped her {}."],
    ["Good friends ___ each other's secrets.", "keep", "share with everyone|forget|sell", "Good friends {} secrets."],
    ["The main idea of the text:", "a true friend supports you in hard times", "how to break a leg|a maths lesson|a school trip", "The main idea is that {}."]
  ], [
    ["loyalty", "staying faithful to someone"],
    ["support", "to help and encourage"],
    ["best friend", "your closest friend"],
    ["respect", "to value someone's feelings and ideas"],
    ["since", "used with a starting point in time"]
  ]);

  // ===== 3) Polite conversations =====
  lesson(3, { title: "Polite conversations", intro: "Polite language helps us make requests, offers and appointments in a friendly way. 📞🙂",
    sections: [story("Dialogue (written by Kanz): At the clinic", [
      "Receptionist: Good morning, City Clinic. How can I help you?",
      "Salma: Good morning. Could I make an appointment with Dr Fathy, please?",
      "Receptionist: Certainly. Would Tuesday at 4 pm suit you?  Salma: I'm afraid I'm busy then. Is Wednesday possible?",
      "Receptionist: Yes, Wednesday at 5 pm is free.  Salma: That's perfect. Thank you very much.  Receptionist: You're welcome. See you on Wednesday."]),
      { icon: "💬", h: "Useful polite phrases", html: "<p><b>Requests</b>: Could I…? Would you mind + -ing? Can you…, please?</p><p><b>Offers</b>: Would you like…? Shall I…?</p><p><b>Refusing politely</b>: I'm afraid… / I'm sorry, but…</p><p><b>Accepting</b>: That's perfect. / Sure. / Certainly.</p><p class=\"pg\">📄 Page 32</p>" }] }, [
    ["Salma is calling a:", "clinic", "restaurant|school|bank", "Salma is calling a {}."],
    ["Salma wants to make an appointment with:", "Dr Fathy", "Dr Hoda|a dentist named Ali|the manager", "She wants to see {}."],
    ["The receptionist first suggests:", "Tuesday at 4 pm", "Monday at 9 am|Friday at noon|Sunday at 6 pm", "The first suggestion is {}."],
    ["Salma can't come on Tuesday because she is:", "busy", "ill|travelling|asleep", "She can't come because she is {}."],
    ["The appointment is finally on:", "Wednesday at 5 pm", "Tuesday at 4 pm|Thursday at 5 pm|Wednesday at 9 am", "The appointment is {}."],
    ["Salma says \"That's perfect\" to:", "accept the time", "refuse|complain|say goodbye", "\"That's perfect\" is used to {}."],
    ["\"I'm afraid I'm busy\" is a polite way to:", "refuse", "accept|order|greet", "\"I'm afraid\" is used to {}."],
    ["\"How can I help you?\" is said by the:", "receptionist", "patient|doctor's child|taxi driver", "The {} says it."],
    ["\"Could I make an appointment?\" is a:", "polite request", "complaint|warning|refusal", "It is a {}."],
    ["\"Would you mind ___ the window?\"", "opening", "open|to open|opened", "Would you mind {} the window?"],
    ["\"Would you like ___ some tea?\"", "to have", "having|have|had", "Would you like {} some tea?"],
    ["\"Shall I ___ you a taxi?\" (offer)", "call", "calling|to call|called", "Shall I {} you a taxi?"],
    ["\"Shall I…?\" is used to make an:", "offer", "apology|order|complaint", "\"Shall I…?\" makes an {}."],
    ["A fixed time to meet someone, like a doctor, is an:", "appointment", "apartment|announcement|argument", "A fixed meeting time is an {}."],
    ["The person who answers phones at a clinic or hotel is a:", "receptionist", "pilot|farmer|chef", "The person at the front desk is a {}."],
    ["\"Certainly\" means:", "of course, yes", "never|maybe not|I don't know", "\"Certainly\" means {}."],
    ["The polite reply to \"Thank you\" is:", "You're welcome.", "No way.|What?|Go away.", "We reply: {}"],
    ["To be convenient for someone is to:", "suit them", "sue them|shoot them|scare them", "Convenient means it will {}."],
    ["The opposite of \"polite\" is:", "rude", "kind|nice|gentle", "The opposite of polite is {}."],
    ["\"I'm sorry, but I can't come.\" is a polite:", "refusal", "invitation|offer|greeting", "It is a polite {}."],
    ["Using polite language makes people feel:", "respected", "angry|ignored|confused", "Polite language makes people feel {}."],
    ["The main idea of the dialogue:", "making an appointment politely", "buying medicine|a football match|a school test", "The main idea is {}."]
  ], [
    ["appointment", "a fixed time to meet someone"],
    ["receptionist", "the person who greets and answers calls at a front desk"],
    ["polite request", "asking for something nicely"],
    ["offer", "saying you will do something for someone"],
    ["refuse", "to say no"]
  ]);
})();
