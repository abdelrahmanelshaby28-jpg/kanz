#!/usr/bin/env node
/*
  مولّد content/links.js — يبني طبقة "ربط المناهج" من content/catalog.js + content/lessons/
  الاستخدام:  node gen/make-links.js            (يقرأ ./content ويكتب ./content/links.js)
              node gen/make-links.js --root DIR --out FILE
  لا يعدّل أي درس. المخرَج: window.KANZ_LINKS = {build, grades, subj, links}
*/
const fs = require("fs"), path = require("path");

const args = process.argv.slice(2);
const getArg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const ROOT = getArg("--root", process.cwd());
const OUT = getArg("--out", path.join(ROOT, "content", "links.js"));
const CONTENT = path.join(ROOT, "content");

/* ---------- أدوات نصية ---------- */
const strip = s => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const norm = s => strip(s)
  .replace(/[\u064B-\u0652\u0670\u0640\u200c\u200d\u200e\u200f\u061c]/g, "")
  .replace(/[\u0623\u0625\u0622\u0671\u0672\u0673]/g, "\u0627")
  .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
  .replace(/[\u0624\u0626]/g, "\u064A")
  .replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\s+/g, " ").trim().toLowerCase();

const SHORT = { kg1: "KG1", kg2: "KG2", p1: "١ب", p2: "٢ب", p3: "٣ب", p4: "٤ب", p5: "٥ب", p6: "٦ب", m1: "١ع", m2: "٢ع", m3: "٣ع", s1: "١ث", s2: "٢ث", s3: "٣ث" };
const shortOf = g => SHORT[g] || g.toUpperCase();

/* ---------- ١) الفهرس ---------- */
globalThis.window = globalThis;
globalThis.chainSVG = () => ""; globalThis.numOpts = a => [String(a)]; globalThis.numLineSVG = () => "";
(0, eval)(fs.readFileSync(path.join(CONTENT, "catalog.js"), "utf8"));
const CAT = globalThis.CATALOG, BUILD = globalThis.BUILD;

const grades = [];
const lessons = {};           // id -> meta {id, grade, subject, title, order, file}
const filesNeeded = new Set();
for (const stage of CAT) {
  for (const g of stage.grades || []) {
    grades.push({ id: g.id, name: g.name, short: shortOf(g.id) });
    for (const s of g.subjects || []) {
      (s.lessons || []).forEach((meta, i) => {
        lessons[meta.id] = { id: meta.id, grade: g.id, gradeName: g.name, subject: s.id, subjectName: s.name, title: meta.title || "", unit: meta.unit || "", order: i, file: meta.file || "" };
        if (meta.file) filesNeeded.add(meta.file);
      });
    }
  }
}

/* ---------- ٢) تحميل الدروس ---------- */
const cache = {}; const errs = [];
function loadFile(f) {
  if (cache[f]) return cache[f];
  const p = path.join(CONTENT, "lessons", f);
  if (!fs.existsSync(p)) { errs.push("missing " + f); cache[f] = []; return cache[f]; }
  const got = [];
  globalThis.registerLesson = o => got.push(o);
  try { (0, eval)(fs.readFileSync(p, "utf8")); } catch (e) { errs.push("eval " + f + ": " + e.message); }
  cache[f] = got; return got;
}
const termsOf = d => (d.terms || []).map(t =>
  Array.isArray(t) ? { t: String(t[0] || ""), d: String(t[1] || "") } :
  (typeof t === "object" ? { t: t.t || t.w || t.word || t.term || "", d: t.d || t.m || t.def || t.definition || "" } : { t: String(t || ""), d: "" })
).filter(x => x.t);
const sectionsOf = d => (d.sections || []).map(x => {
  if (typeof x === "string") return { h: "", html: "<p>" + x + "</p>" };
  if (Array.isArray(x)) return { h: x[0] || "", html: x.slice(1).filter(Boolean).join("") };
  return { h: x.h || "", html: x.html || "" };
});

/* ---------- ٣) بناء السلاسل والروابط ---------- */
const out = { build: BUILD, grades, subj: {}, links: {} };
const report = {};
const subjects = [...new Set(Object.values(lessons).map(l => l.subject))];

for (const sid of subjects) {
  const subjName = Object.values(lessons).find(l => l.subject === sid).subjectName;
  // سلسلة الصفوف بالترتيب
  const chain = [];
  for (const g of grades) {
    const ls = Object.values(lessons).filter(l => l.subject === sid && l.grade === g.id).sort((a, b) => a.order - b.order);
    if (ls.length) chain.push({ g: g.id, name: g.name, short: g.short, n: ls.length, ids: ls.map(l => l.id) });
  }
  if (!chain.length) continue;
  out.subj[sid] = { name: subjName, chain: chain.map(c => ({ g: c.g, name: c.name, short: c.short, n: c.n })) };

  // ترتيب عالمي داخل المادة
  let pos = 0; const P = new Map(), gradeOf = new Map(), gradeIndex = new Map();
  chain.forEach((c, i) => { gradeIndex.set(c.g, i); for (const id of c.ids) { P.set(id, pos++); gradeOf.set(id, c.g); } });
  const allIds = chain.flatMap(c => c.ids);

  // نص ومصطلحات كل درس
  const info = {};
  for (const id of allIds) {
    const m = lessons[id];
    const d = m.file ? (loadFile(m.file) || []).find(x => x.id === id) : null;
    const intro = d ? (d.intro || "") : "";
    const sections = d ? sectionsOf(d) : [];
    const terms = d ? termsOf(d) : [];
    const levels = d ? (d.levels || []) : [];
    const parts = [intro];
    sections.forEach(s => { parts.push(s.h || ""); parts.push(s.html || ""); });
    levels.forEach(l => (l.questions || []).forEach(q => {
      parts.push(q.q || ""); (q.o || []).forEach(o => parts.push(String(o))); parts.push(q.e || "");
    }));
    const body = norm([intro, ...sections.map(s => (s.h || "") + " " + (s.html || ""))].join(" \n "));
    info[id] = {
      id, title: m.title,
      text: norm(parts.join(" \n ")), body,
      toks: body ? body.split(" ") : [],
      declared: [...new Set(terms.map(t => norm(t.t)).filter(t => t && t.split(" ").length <= 6 && t.replace(/ /g, "").length >= 2))]
    };
  }

  // أول مكان تُدرَّس فيه كل كلمة
  const firstTeach = new Map();
  for (const id of allIds) for (const t of info[id].declared) if (!firstTeach.has(t)) firstTeach.set(t, P.get(id));
  const vocabByFirst = new Map();
  for (const t of firstTeach.keys()) { const k = t.split(" ")[0]; if (!vocabByFirst.has(k)) vocabByFirst.set(k, []); vocabByFirst.get(k).push(t); }

  // مصطلحات استُخدمت قبل ما تتدرّس
  const late = new Map();
  for (const id of allIds) {
    const toks = info[id].text.split(" "); const seen = new Set();
    for (let i = 0; i < toks.length; i++) {
      const cands = vocabByFirst.get(toks[i]); if (!cands) continue;
      for (const t of cands) {
        if (seen.has(t)) continue;
        const w = t.split(" "); let ok = true;
        for (let k = 1; k < w.length; k++) if (toks[i + k] !== w[k]) { ok = false; break; }
        if (!ok) continue;
        seen.add(t);
        const tp = firstTeach.get(t);
        if (tp > P.get(id)) {
          const tid = allIds[tp];
          const e = late.get(t) || { term: t, teachId: tid, uses: [] };
          e.uses.push(id); late.set(t, e);
        }
      }
    }
  }

  // "بيبني على": تشابه مع دروس الصفوف السابقة (الأقرب أولًا)
  const links = {};
  for (const id of allIds) {
    const gi = gradeIndex.get(gradeOf.get(id)), p = P.get(id), me = info[id];
    const myTerms = new Set(me.declared), myBody = new Set(me.toks);
    const scored = [];
    for (let back = 1; back <= 3 && gi - back >= 0; back++) {
      for (const cid of chain[gi - back].ids) {
        if (P.get(cid) >= p) continue;
        const c = info[cid]; let score = 0; const shared = [];
        for (const t of c.declared) {
          if (myTerms.has(t)) { score += 3; shared.push(t); }
          else if (myBody.has(t) || me.text.includes(t)) { score += 1; shared.push(t); }
        }
        if (!score) continue;
        for (const t of me.declared) if (c.text.includes(t)) { score += 1; if (!shared.includes(t)) shared.push(t); }
        scored.push({ id: cid, score: score * (back === 1 ? 1 : back === 2 ? 0.6 : 0.4), shared });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    links[id] = { b: scored.filter(x => x.score >= 2).slice(0, 3).map(x => [x.id, x.shared.slice(0, 3).join("|")]), n: [] };
  }
  for (const id of allIds) for (const [bid, t] of links[id].b) if (links[bid]) links[bid].n.push([id, t]);
  for (const id of allIds) {
    const seen = new Set();
    links[id].n = links[id].n.filter(x => (seen.has(x[0]) ? false : (seen.add(x[0]), true))).slice(0, 3);
  }
  for (const id of allIds) out.links[id] = links[id];

  report[sid] = {
    name: subjName, lessons: allIds.length, grades: chain.length,
    withBuildsOn: allIds.filter(id => links[id].b.length).length,
    withLeadsTo: allIds.filter(id => links[id].n.length).length,
    linkPairs: allIds.reduce((n, id) => n + links[id].b.length, 0),
    lateTerms: late.size,
    lateUses: [...late.values()].reduce((n, e) => n + e.uses.length, 0)
  };
}

/* ---------- ٤) الكتابة ---------- */
const header = "/* ربط المناهج: طبقة فوق المحتوى — مفيش نص درس اتغيّر. مولّد من content/catalog.js + content/lessons/ بـ gen/make-links.js */\n";
fs.writeFileSync(OUT, header + "window.KANZ_LINKS = " + JSON.stringify(out) + ";\n");

const totalLessons = Object.keys(out.links).length;
console.log("BUILD", BUILD);
console.log("catalog lessons", Object.keys(lessons).length, "| links lessons", totalLessons);
console.log("subjects", Object.keys(out.subj).length, "| files loaded", Object.keys(cache).length, "| eval errors", errs.length);
console.log("size", (fs.statSync(OUT).size / 1024).toFixed(0) + " KB");
if (errs.length) console.log("errors sample", errs.slice(0, 8));
console.log(JSON.stringify(report, null, 1).slice(0, 2500));
