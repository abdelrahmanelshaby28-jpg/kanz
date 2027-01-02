(function () {
  "use strict";
  var FMT = new Intl.NumberFormat("ar-EG");
  var APP = "https://abdelrahmanelshaby28-jpg.github.io/kanz/";
  var stats = null, INDEX = [], GRADES = [], STAGES = [];
  var root = document.getElementById("app");

  var AR = { "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩" };
  function n(x) {
    return new Intl.NumberFormat("en-US").format(x).replace(/[0-9]/g, function (d) { return AR[d]; }).replace(/,/g, "٬");
  }
  function plural(count, forms) {
    // forms: [واحد, اتنين, ٣-١٠, ١١+]
    if (count === 1) return forms[0];
    if (count === 2) return forms[1];
    if (count >= 3 && count <= 10) return n(count) + " " + forms[2];
    return n(count) + " " + forms[3];
  }
  function qText(c) { return plural(c, ["سؤال واحد", "سؤالين", "أسئلة", "سؤال"]); }
  function lvText(c) { return plural(c, ["مستوى واحد", "مستويين", "مستويات", "مستوى"]); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function qOf(id) { var s = stats && stats.lessons[id]; return s ? s.q : 0; }
  function lvOf(id) { var s = stats && stats.lessons[id]; return s ? s.lv : 0; }

  function build() {
    STAGES = (window.CATALOG || []).map(function (st) {
      return { name: st.name, icon: st.icon, grades: st.grades.map(function (g) {
        GRADES.push(g);
        return g;
      }) };
    });
    GRADES.forEach(function (g) {
      (g.subjects || []).forEach(function (s) {
        (s.lessons || []).forEach(function (l, i) {
          INDEX.push({ id: l.id, title: l.title, unit: l.unit, file: l.file, gid: g.id, gname: g.name, sid: s.id, sname: s.name, sicon: s.icon, i: i });
        });
      });
    });
  }

  function findLesson(id) { for (var i = 0; i < INDEX.length; i++) if (INDEX[i].id === id) return INDEX[i]; return null; }
  function findGrade(id) { for (var i = 0; i < GRADES.length; i++) if (GRADES[i].id === id) return GRADES[i]; return null; }
  function findSubject(gid, sid) { var g = findGrade(gid); if (!g) return null; for (var i = 0; i < g.subjects.length; i++) if (g.subjects[i].id === sid) return g.subjects[i]; return null; }

  function totals() {
    var q = 0;
    INDEX.forEach(function (it) { q += qOf(it.id); });
    return { lessons: INDEX.length, questions: q, grades: GRADES.length };
  }

  function subjectStats(sub) {
    var q = 0, ls = sub.lessons || [];
    ls.forEach(function (l) { q += qOf(l.id); });
    return { lessons: ls.length, questions: q };
  }

  function header() {
    return '<header><div class="wrap hrow">' +
      '<a class="logo" href="#/"><svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9 2.9-6z" fill="#ffc23d" stroke="#4c22b8" stroke-width="1.4" stroke-linejoin="round"/></svg> كنز</a>' +
      '<div class="hspace"></div>' +
      '<a class="hbtn" href="#grades">الصفوف</a>' +
      '<a class="hbtn p" href="#/exam">امتحن نفسك</a>' +
      '</div></header>';
  }

  function home() {
    var t = totals();
    var picks = pickExams(3);
    var h = '<main class="wrap">' +
      '<section class="hero">' +
        '<span class="pill">كل درس ومعاه امتحانه</span>' +
        '<h1>ذاكر الدرس، وامتحن نفسك في دقايق</h1>' +
        '<p>' + n(t.lessons) + ' درس من كي جي ١ لحد الصف الثالث الثانوي، وكل درس وراه أسئلة بتصحح نفسها.</p>' +
        '<div class="ctas"><a class="btn sun" href="#grades">ابدأ درس</a><a class="btn ghost" href="#/exam">امتحن نفسك</a></div>' +
      '</section>' +
      '<div class="stats">' +
        '<div class="stat"><b>' + n(t.lessons) + '</b><span>درس</span></div>' +
        '<div class="stat"><b>' + n(t.questions) + '</b><span>سؤال</span></div>' +
        '<div class="stat"><b>' + n(t.grades) + '</b><span>صف</span></div>' +
      '</div>' +
      '<p class="labnote">دي نسخة تجريبية للشكل الجديد — مش الموقع الحي. الأرقام محسوبة من محتوى الموقع نفسه.</p>' +
      '<section class="sec" id="grades">' +
        '<div class="sechead"><h2>اختار صفك</h2></div><div class="underline"></div>' +
        '<div class="grades">' + GRADES.map(function (g) {
          return '<a class="gchip" href="#/g/' + g.id + '/' + (g.subjects[0] ? g.subjects[0].id : "") + '">' + esc(g.name) + '</a>';
        }).join("") + '</div>' +
        '<div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>' +
        '<input id="q" type="search" placeholder="دور على درس…" aria-label="دور على درس"></div>' +
        '<div class="results" id="results"></div>' +
      '</section>' +
      '<section class="sec">' +
        '<div class="sechead"><h2>امتحن نفسك</h2><a class="more" href="#/exam">كل الامتحانات</a></div><div class="underline"></div>' +
        '<div class="stack" style="margin-top:10px">' + picks.map(examCard).join("") + '</div>' +
      '</section>' +
      stageIndex() +
      '</main>';
    return h;
  }

  function examCard(it) {
    return '<div class="card">' +
      '<div class="meta"><span class="tag">' + esc(it.sname) + '</span><span class="tag">' + esc(it.gname) + '</span></div>' +
      '<p class="rtitle" style="margin-top:8px">' + esc(it.title) + '</p>' +
      '<div class="meta"><span class="tag">' + qText(qOf(it.id)) + '</span><span class="tag">' + lvText(lvOf(it.id)) + '</span><span class="tag">تصحيح فوري</span></div>' +
      '<a class="btn violet" style="margin-top:10px;width:100%" href="#/l/' + it.id + '">ابدأ الامتحان</a>' +
      '</div>';
  }

  function stageIndex() {
    return STAGES.map(function (st) {
      return '<section class="stage"><h3>' + esc(st.name) + '</h3><div class="grades">' +
        st.grades.map(function (g) { return '<a class="gchip" href="#/g/' + g.id + '/' + (g.subjects[0] ? g.subjects[0].id : "") + '">' + esc(g.name) + '</a>'; }).join("") +
        '</div></section>';
    }).join("");
  }

  function examPage() {
    var picks = pickExams(6);
    return '<main class="wrap"><section class="lhead"><h1>امتحن نفسك</h1><p class="note">امتحانات قصيرة من دروس حقيقية في كنز.</p></section>' +
      '<div class="stack" style="margin-top:14px">' + picks.map(examCard).join("") + '</div></main>';
  }

  function pickExams(count) {
    // امتحان سريع = درس فيه من ٦ لـ٢٠ سؤال، مش درس ب١٠٠ سؤال
    var cand = INDEX.filter(function (it) { var q = qOf(it.id); return q >= 6 && q <= 20; });
    if (cand.length < count) cand = INDEX.filter(function (it) { return qOf(it.id) >= 6; });
    if (!cand.length) cand = INDEX.slice();
    var out = [], seen = {};
    var step = Math.max(1, Math.floor(cand.length / (count + 1)));
    for (var i = 0; out.length < count && i < cand.length; i += step) {
      var it = cand[i];
      if (seen[it.sid + it.gid]) continue;
      seen[it.sid + it.gid] = 1;
      out.push(it);
    }
    return out.slice(0, count);
  }

  function subjectPage(gid, sid) {
    var g = findGrade(gid), s = findSubject(gid, sid);
    if (!g || !s) return '<main class="wrap"><p class="note">مش لاقي الصفحة دي.</p></main>';
    var st = subjectStats(s);
    var first = (s.lessons || [])[0];
    var units = [], map = {};
    (s.lessons || []).forEach(function (l) {
      var u = l.unit || "دروس";
      if (!map[u]) { map[u] = []; units.push(u); }
      map[u].push(l);
    });
    var body = units.map(function (u) {
      return '<section class="unit"><h3>' + esc(u) + '</h3><div class="stack" style="margin-top:8px">' +
        map[u].map(function (l) {
          var idx = INDEX.findIndex(function (x) { return x.id === l.id; });
          return '<a class="card lesson" href="#/l/' + l.id + '">' +
            '<div class="num">' + n(idx >= 0 ? (INDEX[idx].i + 1) : 1) + '</div>' +
            '<div class="mid"><p class="rtitle">' + esc(l.title) + '</p>' +
            '<div class="meta"><span class="tag">' + qText(qOf(l.id)) + '</span><span class="tag">' + lvText(lvOf(l.id)) + '</span></div></div>' +
            '<span class="go">ابدأ</span>' +
            '</a>';
        }).join("") + '</div></section>';
    }).join("");
    return '<main class="wrap">' +
      '<section class="shead">' +
        '<span class="pill" style="background:#f3ecff;color:var(--primary-dark)">' + esc(g.name) + '</span>' +
        '<h1>' + esc(s.name) + '</h1>' +
        '<div class="meta"><span class="tag">' + n(st.lessons) + ' درس</span><span class="tag">' + n(st.questions) + ' سؤال</span></div>' +
        (first ? '<div class="ctas" style="margin-top:14px"><a class="btn violet" href="#/l/' + first.id + '">ابدأ أول درس</a></div>' : "") +
      '</section>' +
      '<div class="grades">' + g.subjects.map(function (x) {
        return '<a class="gchip' + (x.id === sid ? " on" : "") + '" href="#/g/' + g.id + '/' + x.id + '">' + esc(x.name) + '</a>';
      }).join("") + '</div>' +
      body + '</main>';
  }

  function lessonPage(id) {
    var it = findLesson(id);
    if (!it) return '<main class="wrap"><p class="note">مش لاقي الدرس ده.</p></main>';
    var sibs = INDEX.filter(function (x) { return x.gid === it.gid && x.sid === it.sid; });
    var pos = sibs.findIndex(function (x) { return x.id === it.id; });
    var prev = pos > 0 ? sibs[pos - 1] : null;
    var next = pos >= 0 && pos < sibs.length - 1 ? sibs[pos + 1] : null;
    return '<main class="wrap">' +
      '<section class="lhead">' +
        '<div class="meta"><span class="tag">' + esc(it.sname) + '</span><span class="tag">' + esc(it.gname) + '</span>' + (it.unit ? '<span class="tag">' + esc(it.unit) + '</span>' : "") + '</div>' +
        '<h1 style="margin-top:8px">' + esc(it.title) + '</h1>' +
        '<div class="meta"><span class="tag">' + qText(qOf(it.id)) + '</span><span class="tag">' + lvText(lvOf(it.id)) + '</span><span class="tag ok">تصحيح فوري</span></div>' +
      '</section>' +
      '<article class="lbody" id="lesson-body"><p class="note">بيتحمّل الدرس…</p></article>' +
      '<div id="ks-slot" data-grade="' + esc(it.gid) + '" data-subject="' + esc(it.sid) + '"></div>' +
      '<section class="qcta">' +
        '<a class="btn violet" href="' + APP + '#/l/' + it.id + '">ابدأ الأسئلة (' + n(qOf(it.id)) + ')</a>' +
      '</section>' +
      '<div class="foot-nav">' +
        (prev ? '<a class="btn line" href="#/l/' + prev.id + '">الدرس السابق</a>' : "") +
        (next ? '<a class="btn line" href="#/l/' + next.id + '">الدرس التالي</a>' : "") +
      '</div>' +
      '</main>';
  }

  function loadLessonBody(it) {
    var box = document.getElementById("lesson-body");
    if (!box || !it.file) return Promise.resolve();
    return fetch("/kanz/content/lessons/" + it.file, { cache: "force-cache" })
      .then(function (r) { if (!r.ok) throw new Error("no file"); return r.text(); })
      .then(function (src) {
        var found = null;
        try { new Function("registerLesson", src)(function (o) { if (o && o.id === it.id) found = o; }); } catch (e) { throw e; }
        if (!found) throw new Error("no lesson");
        var html = "";
        // شرح الدرس نفسه HTML جاهز من محتوى الموقع، فبيتحط زي ما هو (زي الصفحة الحية)
        if (found.intro) html += '<p class="lintro">' + found.intro + '</p>';
        (found.sections || []).forEach(function (sec) {
          html += '<section class="lsec">' + (sec.h ? '<h3>' + esc(sec.h) + '</h3>' : '') + (sec.html || "") + '</section>';
        });
        if (!html) html = '<p class="note">الدرس ده لسه من غير شرح مكتوب.</p>';
        box.innerHTML = html;
        return found;
      })
      .catch(function () {
        box.innerHTML = '<p class="note">مش قادر أجيب شرح الدرس دلوقتي — الأسئلة والملخصات شغالين زي ما هما.</p>';
      });
  }

  function route() {
    var h = location.hash || "#/";
    var m;
    var html;
    if ((m = h.match(/^#\/g\/([^/]+)\/([^/]+)/))) html = subjectPage(m[1], m[2]);
    else if ((m = h.match(/^#\/l\/([^/]+)/))) html = lessonPage(m[1]);
    else if (h === "#/exam") html = examPage();
    else html = home();
    root.innerHTML = html;
    window.scrollTo(0, 0);
    if ((m = h.match(/^#\/l\/([^/]+)/))) {
      var lid = m[1], it = findLesson(lid);
      loadLessonBody(it).then(function () {
        var slot = document.getElementById("ks-slot");
        if (slot && window.KanzSummaries) {
          try { window.KanzSummaries.mount(slot, lid, slot.dataset.grade, slot.dataset.subject); } catch (e) {}
        }
      });
    }
    var q = document.getElementById("q");
    if (q) q.addEventListener("input", function () { search(q.value); });
  }

  function search(term) {
    var box = document.getElementById("results");
    if (!box) return;
    var t = term.trim();
    if (t.length < 2) { box.innerHTML = ""; return; }
    var hits = INDEX.filter(function (x) { return x.title.toLowerCase().indexOf(t.toLowerCase()) >= 0; }).slice(0, 10);
    box.innerHTML = hits.length ? hits.map(function (x) {
      return '<a class="card lesson" href="#/l/' + x.id + '">' +
        '<div class="num">' + n(x.i + 1) + '</div>' +
        '<div class="mid"><p class="rtitle">' + esc(x.title) + '</p><div class="meta"><span class="tag">' + esc(x.sname) + '</span><span class="tag">' + esc(x.gname) + '</span></div></div>' +
        '<span class="gobtn line">افتح</span></a>';
    }).join("") : '<p class="note">مفيش نتايج.</p>';
  }

  function boot() {
    fetch("./stats.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (data) {
      stats = data;
      build();
      root.insertAdjacentHTML("beforebegin", header());
      window.addEventListener("hashchange", route);
      route();
    }).catch(function (e) {
      root.innerHTML = '<main class="wrap"><p class="note">مش لاقي بيانات الدروس: ' + esc(e.message) + '</p></main>';
    });
  }

  // الفهرس بيتحمّل من جديد كل مرة (نسخة الكاش القديمة كانت بتخلي الأرقام قديمة)
  var cat = document.createElement("script");
  cat.src = "/kanz/content/catalog.js?t=" + Date.now();
  cat.onload = boot;
  cat.onerror = function () {
    root.innerHTML = '<main class="wrap"><p class="note">مش لاقي فهرس الموقع.</p></main>';
  };
  document.head.appendChild(cat);
})();
