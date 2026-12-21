(function () {
  const M = (q, a, s, e) => ({ q, o: numOpts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const fmt = m => { m = ((m % 720) + 720) % 720; const h = Math.floor(m / 60) || 12; return h + ":" + String(m % 60).padStart(2, "0"); };
  const tm = (h, m) => h * 60 + m;
  const opts = (ans, alts) => { const out = [fmt(ans)]; for (const a of alts) { const f = fmt(a); if (out.length < 4 && !out.includes(f)) out.push(f); } return out; };
  const AFT = (h, m, d) => { const s = tm(h, m), a = s + d; return C(`What time will it be ${d} minutes after ${fmt(s)}?`, opts(a, [s - d, a + 10, a - 10, a + 60]), `${fmt(s)} + ${d} min = ${fmt(a)}`); };
  const BEF = (h, m, d) => { const s = tm(h, m), a = s - d; return C(`What time was it ${d} minutes before ${fmt(s)}?`, opts(a, [s + d, a + 10, a - 10, a - 60]), `${fmt(s)} − ${d} min = ${fmt(a)}`); };
  const hm = m => { const h = Math.floor(m / 60), r = m % 60; return h && r ? `${h} h ${r} min` : h ? `${h} h` : `${r} min`; };
  const HO = (ans, alts) => { const out = [hm(ans)]; for (const a of alts) { const f = hm(a); if (a > 0 && out.length < 4 && !out.includes(f)) out.push(f); } return out; };
  const t = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  const EL = (a, b, who) => { const d = b - a; return C(`${who || "Elapsed time"} from ${t(a)} to ${t(b)}:`, HO(d, [d + 10, d - 10, d + 60, d + 20]), `${hm(d)}`); };
  const TOM = (h, m) => M(`${h} h ${m} min = ? minutes`, h * 60 + m, [h * 100 + m, h * 60 + m + 10]);
  const TOH = mins => C(`${mins} minutes =`, HO(mins, [mins + 30, mins + 10, mins - 10]));
  const U = (q, a) => C(q, [a].concat(["seconds", "minutes", "hours", "days"].filter(x => x !== a)).slice(0, 4));
  const ms = s => { const m = Math.floor(s / 60), r = s % 60; return m && r ? `${m} min ${r} s` : m ? `${m} min` : `${r} s`; };
  const SO = (ans, alts) => { const out = [ms(ans)]; for (const a of alts) { const f = ms(a); if (a > 0 && out.length < 4 && !out.includes(f)) out.push(f); } return out; };

  registerLesson({ id: "p3-me-2-1", lang: "en", title: "Finding Time Before and After (Part 1)",
    intro: "What time will it be in 30 minutes? What time was it 40 minutes ago? We use the clock and the number line to move forward or backward. ⏰",
    sections: [
      { icon: "⏰", h: "Reading a clock", html: `<p>The <b>short hand</b> shows the hour and the <b>long hand</b> shows the minutes. 1 hour = 60 minutes. Each number on the clock = 5 minutes for the long hand.</p>` },
      { icon: "➡️", h: "After", html: `<p>"After" means move <b>forward</b> (add). 55 minutes after 4:10 → 4:10 + 50 min = 5:00, + 5 min = <b>5:05</b>.</p>` },
      { icon: "⬅️", h: "Before", html: `<p>"Before" means move <b>backward</b> (subtract). 40 minutes before 2:20 → <b>1:40</b>.</p><div class="tip">💡 Jump to the nearest full hour first, then add or subtract the rest.</div>` }
    ],
    terms: [{ t: "hour hand", d: "the short hand." }, { t: "minute hand", d: "the long hand." }, { t: "1 hour", d: "60 minutes." }, { t: "half an hour", d: "30 minutes." }, { t: "quarter of an hour", d: "15 minutes." }],
    levels: [
      { name: "Concepts", questions: [
        C("1 hour =", ["60 minutes", "100 minutes", "30 minutes", "24 minutes"]), C("The short hand shows the:", ["hour", "minutes", "seconds", "day"]), C("The long hand shows the:", ["minutes", "hour", "day", "month"]),
        C("To find the time 'after', we move:", ["forward", "backward", "nowhere", "we multiply"]), C("To find the time 'before', we move:", ["backward", "forward", "we multiply", "we divide"]),
        T("Each number on the clock = 5 minutes for the long hand.", true), T("Half an hour = 30 minutes.", true), T("A quarter of an hour = 20 minutes.", false),
        C("If the long hand points to 3, the minutes are:", ["15", "3", "30", "45"]), C("If the long hand points to 9, the minutes are:", ["45", "9", "90", "30"])
      ]},
      { name: "After 1", questions: [AFT(4, 0, 15), AFT(6, 35, 25), AFT(10, 15, 40), AFT(9, 0, 30), AFT(3, 10, 20), AFT(7, 5, 45), AFT(1, 30, 30), AFT(2, 25, 35), AFT(5, 40, 20), AFT(8, 15, 15)] },
      { name: "Before 1", questions: [BEF(4, 45, 30), BEF(3, 5, 50), BEF(1, 35, 55), BEF(9, 0, 20), BEF(6, 30, 15), BEF(2, 20, 40), BEF(7, 15, 25), BEF(11, 50, 30), BEF(5, 0, 45), BEF(8, 10, 10)] },
      { name: "After 2", questions: [AFT(4, 10, 55), AFT(1, 40, 30), AFT(10, 20, 50), AFT(8, 45, 25), AFT(3, 30, 40), AFT(11, 50, 30), AFT(6, 15, 35), AFT(9, 55, 10), AFT(12, 5, 50), AFT(2, 40, 45)] },
      { name: "Before 2", questions: [BEF(9, 25, 45), BEF(7, 5, 25), BEF(3, 15, 40), BEF(2, 25, 55), BEF(10, 10, 35), BEF(4, 0, 15), BEF(12, 20, 30), BEF(6, 5, 20), BEF(1, 10, 40), BEF(5, 30, 50)] },
      { name: "Reading clocks", questions: [
        C("Short hand on 4, long hand on 12:", ["4:00", "12:20", "4:12", "12:04"]), C("Short hand between 6 and 7, long hand on 6:", ["6:30", "6:06", "7:30", "6:60"]),
        C("Short hand just after 2, long hand on 3:", ["2:15", "3:10", "2:03", "3:02"]), C("Short hand just before 9, long hand on 9:", ["8:45", "9:45", "9:09", "8:09"]),
        C("5:30 means:", ["half past 5", "quarter past 5", "quarter to 5", "6 o'clock"]), C("7:15 means:", ["quarter past 7", "half past 7", "quarter to 7", "quarter past 8"]),
        C("3:45 means:", ["quarter to 4", "quarter past 3", "half past 3", "quarter past 4"]), C("At 10:00 the long hand points to:", ["12", "10", "6", "3"]),
        C("At 1:30 the long hand points to:", ["6", "1", "3", "12"]), T("At 6:00 the two hands make a straight line.", true)
      ]},
      { name: "Word problems", questions: [
        C("Ahmed arrived at the club at 6:15. He left home 35 minutes before. When did he leave?", opts(tm(5, 40), [tm(6, 50), tm(5, 50), tm(5, 30)])),
        C("A math class lasted 50 minutes and ended at 12:10. When did it start?", opts(tm(11, 20), [tm(1, 0), tm(11, 30), tm(11, 10)])),
        C("The first half of a match started at 3:20 and lasted 45 minutes. When did it end?", opts(tm(4, 5), [tm(2, 35), tm(4, 15), tm(3, 55)])),
        C("I walked 30 minutes and reached the zoo at 9:20. When did I leave?", opts(tm(8, 50), [tm(9, 50), tm(8, 40), tm(9, 0)])),
        C("Reem reached school at 7:50 after 20 minutes on the way. When did she leave?", opts(tm(7, 30), [tm(8, 10), tm(7, 20), tm(7, 40)])),
        C("An art class ended at 12:15 after 30 minutes. When did it start?", opts(tm(11, 45), [tm(12, 45), tm(11, 35), tm(12, 0)])),
        C("A film starts at 4:30 and lasts 40 minutes. When does it end?", opts(tm(5, 10), [tm(3, 50), tm(5, 0), tm(5, 20)])),
        C("Sami got on a train at 10:40. The trip took 35 minutes. When did he arrive?", opts(tm(11, 15), [tm(10, 5), tm(11, 5), tm(11, 25)])),
        C("Break ends at 10:30 and lasts 25 minutes. When does it start?", opts(tm(10, 5), [tm(10, 55), tm(10, 15), tm(9, 55)])),
        C("Mom put a cake in the oven at 2:50. It needs 30 minutes. When is it ready?", opts(tm(3, 20), [tm(2, 20), tm(3, 10), tm(3, 30)]))
      ]},
      { name: "True or false", questions: [
        T("15 minutes after 4:00 is 4:15.", true), T("30 minutes before 4:45 is 4:15.", true), T("50 minutes after 10:00 is 10:50.", true), T("40 minutes before 2:20 is 1:20.", false),
        T("55 minutes after 4:10 is 5:05.", true), T("25 minutes before 7:05 is 6:40.", true), T("45 minutes after 8:20 is 8:65.", false), T("55 minutes before 2:25 is 1:30.", true),
        T("30 minutes after 11:45 is 12:15.", true), T("15 minutes before 3:00 is 3:15.", false)
      ]},
      { name: "Find the mistake", questions: [
        C("What time is 40 minutes before 9:10? Omar said 9:50, Salma said 8:30. Who is right?", ["Salma; 'before' means subtract", "Omar", "Both", "Neither"]),
        C("Hassan said 20 minutes after 5:50 is 5:70. Correct:", ["6:10", "5:30", "6:20", "5:70"]), C("Hoda said 10 minutes before 8:05 is 8:15. Correct:", ["7:55", "8:15", "7:45", "8:00"]),
        BEF(9, 10, 40), AFT(5, 50, 20), BEF(8, 5, 10), AFT(12, 40, 30),
        C("1 hour after 3:20:", ["4:20", "3:80", "4:00", "3:21"]), T("When finding time 'before', we move backward on the number line.", true), T("60 minutes = 1 hour.", true)
      ]},
      { name: "Challenge", questions: [
        AFT(7, 35, 55), BEF(6, 5, 25), AFT(11, 25, 55), BEF(12, 10, 50),
        C("Half an hour before 6:10:", ["5:40", "6:40", "5:30", "6:00"]), C("A quarter of an hour after 9:50:", ["10:05", "9:65", "10:15", "9:35"]),
        C("A quarter of an hour before 1:05:", ["12:50", "1:20", "12:45", "1:00"]), C("2 hours after 10:30:", ["12:30", "11:30", "1:30", "10:32"]),
        T("30 minutes after and then 30 more minutes = 1 hour after.", true), T("60 minutes before 5:15 is 4:15.", true)
      ]}
    ]
  });

  registerLesson({ id: "p3-me-2-2", lang: "en", title: "Finding Time Before and After (Part 2)",
    intro: "How long did you swim? Elapsed time is the time between the start and the end of an activity. We learn to find it and to change minutes into hours. ⏱️",
    sections: [
      { icon: "⏱️", h: "Elapsed time", html: `<p>Steps: (1) count from the start to the next hour, (2) count from that hour to the end, (3) add.</p><p>Omar swam from 3:40 to 5:50 → 20 min + 1 h 50 min = <b>2 h 10 min</b>.</p>` },
      { icon: "🔁", h: "Converting", html: `<p>1 h = 60 min. 1 h 15 min = 75 min • 115 min = 1 h 55 min.</p><div class="tip">⚠️ When minutes are more than 60, change every 60 minutes into 1 hour.</div>` }
    ],
    terms: [{ t: "elapsed time", d: "time between start and end." }, { t: "a.m. / p.m.", d: "before noon / after noon." }, { t: "1 hour", d: "60 minutes." }],
    levels: [
      { name: "Concepts", questions: [
        C("Elapsed time is:", ["the time between the start and the end", "the start time only", "the end time only", "the hours in a day"]),
        C("First step to find elapsed time:", ["count from the start to the next hour", "subtract the hours", "multiply the minutes", "start from the end only"]),
        T("1 hour = 60 minutes.", true), T("90 minutes = 1 hour 30 minutes.", true), T("1 hour 20 minutes = 120 minutes.", false),
        C("'a.m.' means:", ["before noon", "after noon", "night only", "midnight"]), T("From 4:00 to 5:00 = 1 hour.", true), T("From 2:30 to 3:00 = 20 minutes.", false),
        T("From 7:45 to 8:00 = 15 minutes.", true), C("If elapsed minutes are more than 60:", ["change each 60 minutes into an hour", "leave them", "subtract 60 and stop", "multiply by 60"])
      ]},
      { name: "To minutes", questions: [TOM(1, 20), TOM(1, 40), TOM(1, 15), TOM(1, 30), TOM(1, 45), TOM(1, 50), TOM(2, 0), TOM(1, 5), TOM(1, 35), TOM(1, 10)] },
      { name: "To hours", questions: [TOH(70), TOH(95), TOH(105), TOH(110), TOH(80), TOH(115), TOH(75), TOH(90), TOH(100), TOH(65)] },
      { name: "Elapsed time 1", questions: [EL(tm(7, 50), tm(8, 25)), EL(tm(3, 45), tm(4, 30)), EL(tm(1, 10), tm(2, 0)), EL(tm(8, 30), tm(9, 10)), EL(tm(6, 15), tm(7, 0)), EL(tm(9, 40), tm(10, 25)), EL(tm(10, 50), tm(11, 55)), EL(tm(4, 25), tm(5, 40)), EL(tm(9, 10), tm(10, 0)), EL(tm(1, 20), tm(2, 30))] },
      { name: "Elapsed time 2", questions: [EL(tm(3, 40), tm(5, 50)), EL(tm(7, 30), tm(8, 15)), EL(tm(5, 0), tm(6, 15)), EL(tm(2, 45), tm(4, 0)), EL(tm(11, 15), tm(12, 5)), EL(tm(8, 20), tm(9, 50)), EL(tm(6, 35), tm(7, 20)), EL(tm(10, 5), tm(11, 45)), EL(tm(11, 30), tm(12, 10)), EL(tm(4, 10), tm(5, 25))] },
      { name: "Add times", questions: [
        C("45 min + 40 min =", HO(85, [75, 95, 145])), C("30 min + 50 min =", HO(80, [70, 90, 140])), C("60 min + 55 min =", HO(115, [105, 125, 75])),
        C("40 min + 50 min =", HO(90, [80, 100, 150])), C("25 min + 35 min =", HO(60, [50, 70, 120])), C("45 min + 20 min =", HO(65, [55, 75, 125])),
        C("50 min + 30 min + 10 min =", HO(90, [80, 100, 70])), C("35 min + 35 min =", HO(70, [60, 80, 130])), C("1 h + 15 min + 15 min =", HO(90, [80, 100, 75])), C("1 h 20 min + 40 min =", HO(120, [110, 100, 140]))
      ]},
      { name: "Compare", questions: [
        C("60 min ☐ 1 hour", ["=", ">", "<", "can't tell"]), C("1 h 20 min ☐ 90 min", ["<", ">", "=", "can't tell"]), C("100 min ☐ 1 h 50 min", ["<", ">", "=", "can't tell"]),
        C("1 h 15 min ☐ 75 min", ["=", ">", "<", "can't tell"]), C("1 h 45 min ☐ 95 min", [">", "<", "=", "can't tell"]), C("1 h 10 min ☐ 65 min", [">", "<", "=", "can't tell"]),
        C("120 min ☐ 2 hours", ["=", ">", "<", "can't tell"]), C("45 min ☐ 1 hour", ["<", ">", "=", "can't tell"]),
        C("Which is longer: 90 min or 1 h 15 min?", ["90 min", "1 h 15 min", "equal", "can't tell"]), C("Which is longer: 1 h 30 min or 95 min?", ["95 min", "1 h 30 min", "equal", "can't tell"])
      ]},
      { name: "Word problems", questions: [
        EL(tm(7, 30), tm(8, 15), "Sally studied"), EL(tm(5, 15), tm(6, 0), "Ahmed played in the garden"),
        C("Hamza watched a match for 45 min and a show for 30 min. Total:", HO(75, [65, 85, 135])), C("A bus ride of 50 min and a train ride of 35 min. Total:", HO(85, [75, 95, 145])),
        C("Mariam drew for 40 min and colored for 50 min. Total:", HO(90, [80, 100, 150])), C("Hazem played football 45 min and basketball 50 min. Total:", HO(95, [85, 105, 135])),
        C("Gamal read 45 min in the morning and 20 min in the afternoon. Total:", HO(65, [55, 75, 125])), C("Zein said 50 min + 30 min = 1 h 10 min. Correct:", HO(80, [70, 90, 140])),
        C("Add 15 min to 1 h 20 min:", HO(95, [85, 105, 75])), C("Youssef started homework at 4:25 and took 1 h 15 min. He finished at:", ["5:40", "5:30", "5:15", "6:40"])
      ]},
      { name: "True or false", questions: [
        T("From 7:50 to 8:25 = 35 min.", true), T("From 1:10 to 2:00 = 50 min.", true), T("From 3:45 to 4:30 = 55 min.", false), T("110 min = 1 h 50 min.", true), T("70 min = 1 h 7 min.", false),
        T("1 h 40 min = 100 min.", true), T("From 9:40 to 10:25 = 45 min.", true), T("From 5:00 to 6:15 = 75 min.", true), T("95 min = 1 h 35 min.", true), T("From 2:45 to 4:00 = 1 h 25 min.", false)
      ]},
      { name: "Challenge", questions: [
        EL(tm(5, 25), tm(6, 15), "Time"), EL(tm(12, 0) - 720 + 720, tm(12, 45), "Lunch time"),
        C("A film ended at 8:10 after 1 h 30 min. It started at:", ["6:40", "7:40", "6:30", "9:40"]), M("15 min + 30 min + 45 min = ? minutes", 90, [80, 75]),
        C("Which is longer than an hour and a half?", ["100 min", "80 min", "90 min", "60 min"]), T("1 h 15 min + 15 min = 1 h 30 min.", true),
        T("We change to the same unit before adding hours and minutes.", true), M("2 hours = ? minutes", 120, [200, 100]), M("3 hours = ? minutes", 180, [300, 120]), C("150 minutes =", HO(150, [140, 160, 130]))
      ]}
    ]
  });

  registerLesson({ id: "p3-me-2-3", lang: "en", title: "Shorter Time Units",
    intro: "How long does a blink take? About 1 second! We learn the second, a unit shorter than the minute, choose the right unit for each activity, and read a stopwatch. ⏱️",
    sections: [
      { icon: "⏱️", h: "Seconds", html: `<p>1 minute = <b>60 seconds</b>. 1 min 30 s = 90 s • 100 s = 1 min 40 s.</p>` },
      { icon: "📏", h: "Choosing the unit", html: `<ul><li><b>seconds:</b> blinking, tying shoes, drinking a glass of water.</li><li><b>minutes:</b> washing hands, eating dinner, a bath.</li><li><b>hours:</b> a school day, sleeping, a school trip, a film.</li></ul>` },
      { icon: "⌚", h: "Stopwatch", html: `<p>A stopwatch measures time in seconds. Its hand goes around once every 60 seconds.</p>` }
    ],
    terms: [{ t: "second", d: "a very short unit of time." }, { t: "1 minute", d: "60 seconds." }, { t: "stopwatch", d: "measures time in seconds." }],
    levels: [
      { name: "Concepts", questions: [
        C("1 minute =", ["60 seconds", "100 seconds", "30 seconds", "10 seconds"]), C("1 hour =", ["60 minutes", "60 seconds", "100 minutes", "24 minutes"]),
        C("The shortest unit here:", ["second", "minute", "hour", "day"]), C("The longest unit here:", ["day", "hour", "minute", "second"]),
        T("A second is shorter than a minute.", true), T("An hour is shorter than a minute.", false), T("A stopwatch measures time in seconds.", true), T("2 minutes = 120 seconds.", true),
        T("Half a minute = 30 seconds.", true), T("90 seconds = 2 minutes.", false)
      ]},
      { name: "Best unit 1", questions: [
        U("Blowing up a small balloon: 35 ...", "seconds"), U("Swimming 25 meters: 50 ...", "seconds"), U("Watching a film: 2 ...", "hours"), U("A school day: 7 ...", "hours"),
        U("Tying a shoelace: 30 ...", "seconds"), U("A school trip: 11 ...", "hours"), U("Jumping rope 10 times: 15 ...", "seconds"), U("Washing hands: 2 ...", "minutes"),
        U("Eating dinner: 20 ...", "minutes"), U("Taking a bath: 20 ...", "minutes")
      ]},
      { name: "Best unit 2", questions: [
        U("Sleeping at night: 8 ...", "hours"), U("A blink: 1 ...", "seconds"), U("Doing homework: 1 ...", "hours"), U("Drinking a glass of water: 17 ...", "seconds"),
        U("Brushing teeth: 2 ...", "minutes"), U("A football match: 2 ...", "hours"), U("Playing the guitar: 30 ...", "minutes"), U("Praying: 10 ...", "minutes"),
        U("Blowing out a candle: 5 ...", "seconds"), C("Which can be done in about an hour?", ["homework", "brushing teeth", "tying shoes", "crossing the street"])
      ]},
      { name: "To seconds", questions: [[1, 30], [1, 25], [1, 15], [1, 50], [1, 40], [1, 55], [1, 35], [1, 10], [1, 45], [1, 5]].map(([m, s]) => M(`${m} min ${s} s = ? seconds`, m * 60 + s, [m * 100 + s, m * 60 + s + 10])) },
      { name: "To minutes", questions: [85, 105, 110, 65, 75, 70, 90, 100, 115, 80].map(s => C(`${s} seconds =`, SO(s, [s + 10, s - 10, s + 40]))) },
      { name: "Compare", questions: [
        C("Which is less than a minute?", ["45 s", "70 s", "80 s", "90 s"]), C("Which is the longest?", ["80 min", "1 h 15 min", "70 min", "1 h 5 min"]),
        C("1 min 20 s ☐ 75 s", [">", "<", "=", "can't tell"]), C("60 s ☐ 1 min", ["=", ">", "<", "can't tell"]), C("100 s ☐ 2 min", ["<", ">", "=", "can't tell"]),
        C("1 min 50 s ☐ 110 s", ["=", ">", "<", "can't tell"]), C("90 s ☐ 1 min 20 s", [">", "<", "=", "can't tell"]), C("30 s ☐ half a minute", ["=", ">", "<", "can't tell"]),
        C("Which is the longest time?", ["1 min 45 s", "100 s", "1 min 30 s", "95 s"]), C("Which is the shortest time?", ["50 s", "1 min", "70 s", "1 min 5 s"])
      ]},
      { name: "Stopwatch", questions: [
        M("The stopwatch hand points to 15. Seconds:", 15, [3, 30]), M("The stopwatch hand points to 30. Seconds:", 30, [6, 15]), M("The stopwatch hand points to 45. Seconds:", 45, [9, 40]),
        M("The hand went around once. Seconds:", 60, [12, 100]), M("A digital stopwatch shows 00:25. Seconds:", 25, [52, 2]), M("A digital stopwatch shows 01:10. Seconds:", 70, [110, 11]),
        M("A digital stopwatch shows 01:30. Seconds:", 90, [130, 31]), M("A digital stopwatch shows 00:55. Seconds:", 55, [5, 50]),
        T("A stopwatch hand goes around once every 60 seconds.", true), T("We use a stopwatch to time a race.", true)
      ]},
      { name: "Word problems", questions: [
        C("Ali ran a race in 1 min 15 s. In seconds:", ["75 s", "115 s", "65 s", "85 s"]), C("Mona solved a puzzle in 95 s. That is:", ["1 min 35 s", "1 min 95 s", "9 min 5 s", "2 min"]),
        C("Karim swam 50 s then 30 s. Total:", ["1 min 20 s", "80 min", "1 min 30 s", "50 s"]), C("Hoda jumped rope 40 s and then 40 s again. Total:", ["1 min 20 s", "1 min 40 s", "80 min", "1 min"]),
        C("Sami tied his shoes in 25 s; his brother took 40 s. Who was faster?", ["Sami", "his brother", "same", "can't tell"]), C("Ahmed ran 100 m in 18 s, Omar in 15 s. Who was faster?", ["Omar", "Ahmed", "same", "can't tell"]),
        C("Laila blew up a balloon in 35 s. How many seconds are left to make a minute?", ["25 s", "35 s", "65 s", "15 s"]), C("A race from second 0 to second 48 took:", ["48 s", "48 min", "12 s", "60 s"]),
        C("Yasser drank two glasses: 17 s and 13 s. Total:", ["30 s", "20 s", "40 s", "1 min"]), C("Which activity takes only seconds?", ["a blink", "sleeping", "a school day", "a trip"])
      ]},
      { name: "True or false", questions: [
        T("1 min 30 s = 90 s.", true), T("120 s = 1 min.", false), T("We measure a blink in seconds.", true), T("We measure sleep in seconds.", false), T("100 s = 1 min 40 s.", true),
        T("1 min 5 s = 65 s.", true), T("We measure a school day in minutes only.", false), T("A minute is longer than a second.", true), T("We measure washing hands in minutes.", true), T("80 s = 1 min 20 s.", true)
      ]},
      { name: "Challenge", questions: [
        C("Sara said a blink takes 1 minute. Correct:", ["1 second", "1 hour", "no mistake", "10 minutes"]), M("2 min 10 s = ? seconds", 130, [210, 120]), M("3 min = ? seconds", 180, [300, 120]),
        C("150 seconds =", ["2 min 30 s", "1 min 50 s", "1 min 30 s", "3 min"]), C("It is 4:30 p.m. 20 minutes later it will be:", ["4:50 p.m.", "4:10 p.m.", "5:00 p.m.", "5:20 p.m."]),
        C("A math test took 1 h 20 min. In minutes:", ["80", "120", "60", "90"]), C("It is 7:45 a.m. 15 minutes earlier it was:", ["7:30 a.m.", "8:00 a.m.", "7:15 a.m.", "8:30 a.m."]),
        C("Elapsed time from 3:00 p.m. to 3:30 p.m.:", ["30 min", "15 min", "20 min", "40 min"]), C("Blowing out a candle takes about 5:", ["seconds", "minutes", "hours", "days"]), T("60 seconds make 1 minute and 60 minutes make 1 hour.", true)
      ]}
    ]
  });
})();
