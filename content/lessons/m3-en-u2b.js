/* m3-en-u2b — Grammar: Third Conditional */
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
  // ===== 4) Grammar: Third Conditional (book Unit 2) =====
  lesson(4, { title: "Grammar: Third Conditional", intro: "If I had studied harder, I would have passed. Talk about imaginary pasts and regrets. ⏳",
    sections: [{ icon: "🔤", h: "Form", html: "<p><b>If + past perfect, would have + past participle</b></p><p><i>If I had studied harder, I would have passed the exam.</i><br><i>If we had left earlier, we would have caught the train.</i><br><i>If she hadn't been ill, she would have come.</i></p>" },
      { icon: "💭", h: "When do we use it?", html: "<p>For an <b>imaginary past</b>: something did <b>not</b> happen, and we imagine the different result. It is the conditional of <b>regret</b> and of looking back: <i>If I had known, I would have told you.</i> (but I didn't know)</p><p>In the result clause we can use <b>could have</b> or <b>might have</b>: <i>If you had asked, I could have helped you.</i> <i>If he had run faster, he might have won.</i></p>" },
      { icon: "⚖️", h: "The three conditionals together", html: "<table><tr><td><b>First</b></td><td>If I study, I will pass. (possible now or in the future)</td></tr><tr><td><b>Second</b></td><td>If I studied, I would pass. (imaginary now)</td></tr><tr><td><b>Third</b></td><td>If I had studied, I would have passed. (imaginary past)</td></tr></table>" },
      { icon: "⚠️", h: "Common mistakes", html: "<ul><li><i>If I would have known…</i> ✗ → <i>If I had known…</i> ✓</li><li><i>If I had studied, I would pass</i> ✗ (mixed) → <i>…I would have passed</i> ✓</li><li>Don't forget <b>have</b>: <i>would have passed</i>, not <i>would passed</i>.</li><li>Use a comma when the if-clause comes first.</li></ul>" },
      { icon: "💬", h: "Dialogue (written by Kanz)", html: "<p><b>Nour:</b> I failed the driving test again.<br><b>Hassan:</b> If you had practised more, you would have passed.<br><b>Nour:</b> I know. If I hadn't been so nervous, I wouldn't have made that mistake.<br><b>Hassan:</b> You could have taken the test with a calmer instructor. Don't worry, you'll pass next time.</p><p class=\"pg\">📄 Page 31</p>" }] }, [
    ["Third conditional form:", "if + past perfect, would have + past participle", "if + past simple, would + verb|if + present simple, will + verb|if + past perfect, would + verb", "It is {}."],
    ["The third conditional describes:", "an imaginary past", "a real future|a present habit|a general truth", "It describes {}."],
    ["\"If I had studied, I ___ passed.\"", "would have", "would|will have|have", "If I had studied, I {} passed."],
    ["\"If we had left earlier, we ___ the train.\"", "would have caught", "would catch|will catch|caught", "If we had left earlier, we {} the train."],
    ["\"If she ___ ill, she would have come.\"", "hadn't been", "wasn't|hasn't been|isn't", "If she {} ill, she would have come."],
    ["In the if-clause of the third conditional we use:", "the past perfect", "the past simple|the present perfect|will + verb", "We use {}."],
    ["The result clause of the third conditional uses:", "would have + past participle", "would + verb|will have + verb|have + past participle", "It uses {}."],
    ["\"If he had run faster, he ___ won.\"", "might have", "might|will have|has", "If he had run faster, he {} won."],
    ["\"If you had asked, I ___ helped you.\"", "could have", "could|can have|would", "If you had asked, I {} helped you."],
    ["\"If I would have known\" is:", "wrong", "correct|formal|poetic", "The phrase is {}."],
    ["\"would passed\" is:", "wrong", "correct|informal|British", "It is {}."],
    ["\"If I had known, I ___ you.\"", "would have told", "would tell|will tell|told", "If I had known, I {} you."],
    ["\"If they ___ the map, they wouldn't have got lost.\"", "had taken", "took|have taken|take", "If they {} the map, they wouldn't have got lost."],
    ["\"If you had studied, you ___ the exam.\"", "would have passed", "would pass|passed|will pass", "If you had studied, you {} the exam."],
    ["\"If it ___ yesterday, we would have gone out.\"", "hadn't rained", "didn't rain|hasn't rained|isn't raining", "If it {} yesterday, we would have gone out."],
    ["The third conditional is often used to express:", "regret", "a promise|an order|a habit", "It expresses {}."],
    ["First conditional: \"If I study, I ___ .\"", "will pass", "would pass|would have passed|passed", "If I study, I {}."],
    ["Second conditional: \"If I studied, I ___ .\"", "would pass", "will pass|would have passed|pass", "If I studied, I {}."],
    ["Third conditional: \"If I had studied, I ___ .\"", "would have passed", "would pass|will pass|passed", "If I had studied, I {}."],
    ["When the if-clause comes first we use:", "a comma", "a semicolon|a question mark|nothing", "We use {}."],
    ["\"If I had seen him, I ___ hello.\"", "would have said", "would say|said|will say", "If I had seen him, I {} hello."],
    ["\"If we hadn't missed the bus, we ___ late.\"", "wouldn't have been", "wouldn't be|aren't|weren't", "If we hadn't missed the bus, we {} late."],
    ["\"If you had told me, I ___ come.\"", "would have", "would|will have|had", "If you had told me, I {} come."],
    ["In the dialogue, Nour failed the:", "driving test", "science exam|job interview|music exam", "Nour failed the {}."],
    ["In the dialogue, Hassan says Nour would have passed if she had:", "practised more", "slept more|eaten less|driven faster", "She would have passed if she had {}."],
    ["In the dialogue, Nour says she made a mistake because she was:", "nervous", "tired|late|ill", "She was {}."],
    ["The past perfect is formed with:", "had + past participle", "have + past participle|was + -ing|did + verb", "It is formed with {}."],
    ["\"If he had known the answer, he ___ his hand up.\"", "would have put", "would put|will put|puts", "If he had known the answer, he {} his hand up."],
    ["A third conditional sentence always describes something that:", "did not happen", "will happen|always happens|is happening now", "It describes something that {}."],
    ["\"If I ___ harder at school, I would have a better job now\" mixes:", "third and second conditionals", "first and second|first and third|two first conditionals", "It mixes {}."]
  ], [
    ["third conditional", "if + past perfect, would have + past participle for imaginary pasts"],
    ["past perfect", "had + past participle"],
    ["regret", "a feeling of sadness about something you did or did not do"],
    ["result clause", "the part of the sentence that gives the consequence"],
    ["could have / might have", "forms used in the result clause to show ability or possibility in the past"]
  ]);
})();
