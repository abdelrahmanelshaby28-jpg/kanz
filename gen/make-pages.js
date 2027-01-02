#!/usr/bin/env node
/*
  مولّد صفحات الدروس الثابتة l/<id>/index.html — يبنيها من content/catalog.js + content/lessons/
  الاستخدام:
      node gen/make-pages.js                        (يقرأ ./content ويكتب ./l)
      node gen/make-pages.js --root DIR --out DIR   (مجلد إخراج مختلف)
      node gen/make-pages.js --only id1,id2         (دروس محددة)
      node gen/make-pages.js --css-ver 4 --share-ver 20261231sh3
      node gen/make-pages.js --dry                  (يقول إيه هيتغيّر بدون كتابة)
  قواعد:
      - لا يعدّل أي درس. بيقرأ بس.
      - بيكتب الصفحة بس لو المحتوى اتغيّر (بايت-بايت)، فالتشغيل المتكرر آمن.
      - القالب هنا هو المصدر الوحيد لشكل الصفحة؛ أي تغيير شكل يتحط في assets/static.css مش هنا.
*/
const fs = require("fs"), path = require("path");

const args = process.argv.slice(2);
const getArg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const flag = n => args.includes(n);
const ROOT = getArg("--root", process.cwd());
const OUTROOT = getArg("--out", path.join(ROOT, "l"));
const CONTENT = path.join(ROOT, "content");
const CSS_VER = getArg("--css-ver", "4");
const SHARE_VER = getArg("--share-ver", "20261231sh3");
const ONLY = getArg("--only", "");
const FILE = getArg("--file", "");
const DRY = flag("--dry");
const BASE = "https://abdelrahmanelshaby28-jpg.github.io/kanz";
/* الدروس اللي ليها نسخة لعب بالصور (/kanz/play/?lesson=) — بتاخد كارت "الأسئلة بقت باللعب" */
const PLAY_IDS = new Set(["kg1-ar-1","kg1-ar-2","kg1-ar-4","kg1-ar-5","kg1-ar-6","kg1-ar-7","kg1-ar-8","kg1-ar-9","kg1-ar-77"]);

/* ---------- أدوات ---------- */
const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const stripTags = s => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  .replace(/\s+/g, " ").trim();

/* ---------- ١) الفهرس ---------- */
globalThis.window = globalThis;
globalThis.chainSVG = () => ""; globalThis.numOpts = a => [String(a)]; globalThis.numLineSVG = () => "";
(0, eval)(fs.readFileSync(path.join(CONTENT, "catalog.js"), "utf8"));
const CAT = globalThis.CATALOG;

const meta = {};                       // id -> {id, grade, gradeName, subject, subjectName, title, order}
const order = [];                      // [{grade, subject, ids:[]}]
for (const stage of CAT) {
  for (const g of stage.grades || []) {
    for (const s of g.subjects || []) {
      const ids = [];
      (s.lessons || []).forEach((m, i) => {
        if (!m || !m.id) return;
        meta[m.id] = { id: m.id, grade: g.id, gradeName: g.name, subject: s.id, subjectName: s.name, title: m.title || "", order: i, file: m.file || "" };
        ids.push(m.id);
      });
      if (ids.length) order.push({ grade: g.id, subject: s.id, ids });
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
const lessonOf = id => {
  const m = meta[id];
  if (!m || !m.file) return null;
  return (loadFile(m.file) || []).find(x => x.id === id) || null;
};

/* ---------- ٣) القالب ---------- */
function pageHtml(id) {
  const m = meta[id], L = lessonOf(id);
  if (!L) return null;
  const title = L.title || m.title || id;
  const headTitle = "شرح درس " + title + " — " + m.gradeName + " · " + m.subjectName + " | كنز";
  let desc = stripTags(L.intro || "");
  if (desc.length > 160) desc = desc.slice(0, 180) + "…";

  const secs = (L.sections || []).map(x => {
    const h = (typeof x === "object" && !Array.isArray(x)) ? (x.h || "") : (Array.isArray(x) ? x[0] || "" : "");
    const html = (typeof x === "object" && !Array.isArray(x)) ? (x.html || "") : (Array.isArray(x) ? x.slice(1).filter(Boolean).join("") : "<p>" + x + "</p>");
    const icon = (typeof x === "object" && !Array.isArray(x) && x.icon) ? x.icon + " " : "";
    return `<section class="sec"><h2>${icon}${esc(h)}</h2>${html}</section>`;
  }).join("\n");

  const terms = (L.terms || []).length ? (() => {
    const items = L.terms.map(t => Array.isArray(t) ? { t: t[0], d: t[1] } :
      (typeof t === "object" ? { t: t.t || t.w || t.word || t.term || "", d: t.d || t.m || t.def || t.definition || "" } : { t: t, d: "" }))
      .filter(x => x.t);
    if (!items.length) return "";
    return `<section class="sec"><h2>كلمات مهمة</h2><dl class="terms">${items.map(x => `<dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd>`).join("")}</dl></section>\n`;
  })() : "";

  const levels = L.levels || [];
  let total = 0;
  levels.forEach(lv => { total += (lv.questions || []).length; });
  const quiz = levels.map(lv => {
    const qs = (lv.questions || []).map(q => {
      const rawOpts = (q.o && q.o.length) ? q.o : (q.t !== undefined ? ["✔️ صح", "✖️ خطأ"] : []);
      const opts = rawOpts.map(o => `<li>${esc(o)}</li>`).join("");
      return `<li><p class="q">${esc(q.q)}</p><ul class="opts">${opts}</ul></li>`;
    }).join("");
    return `<h3>${esc(lv.name || "")}</h3><ol class="qs">${qs}</ol>`;
  }).join("\n");

  // السابق والتالي داخل نفس الصف/المادة
  const grp = order.find(g => g.grade === m.grade && g.subject === m.subject);
  let prev = null, next = null;
  if (grp) {
    const i = grp.ids.indexOf(id);
    if (i > 0) prev = grp.ids[i - 1];
    if (i >= 0 && i < grp.ids.length - 1) next = grp.ids[i + 1];
  }
  const pager = (prev || next) ? `<nav class="pager">` +
    (prev ? `<a rel="prev" href="/kanz/l/${prev}/">→ الدرس السابق: ${esc(meta[prev].title)}</a>` : "") +
    (next ? `<a rel="next" href="/kanz/l/${next}/">الدرس التالي: ${esc(meta[next].title)} ←</a>` : "") +
    `</nav>` : "";

  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(headTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}/l/${id}/">
<meta property="og:type" content="article">
<meta property="og:site_name" content="كنز">
<meta property="og:title" content="${esc(headTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${BASE}/og-image.png">
<meta property="og:url" content="${BASE}/l/${id}/">
<link rel="icon" href="/kanz/assets/icons/favicon-32.png">
<link rel="apple-touch-icon" href="/kanz/assets/icons/apple-touch-icon.png">
<link rel="stylesheet" href="/kanz/assets/static.css?v=${CSS_VER}">
<!-- إحصاء الزيارات: GoatCounter — بدون كوكيز -->
<script data-goatcounter="https://kanz-lessons.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body>
<header class="top"><a class="brand" dir="rtl" href="/kanz/">كنز</a><a class="open" href="/kanz/#/l/${id}">التطبيق</a></header>
<main>
<nav class="crumbs"><a href="/kanz/">الرئيسية</a> › <a href="/kanz/g/${m.grade}/">${esc(m.gradeName)}</a> › <a href="/kanz/g/${m.grade}/${m.subject}/">${esc(m.subjectName)}</a></nav>
<h1>${esc(title)}</h1>
<p class="intro">${esc(L.intro || "")}</p>
${secs}
${terms}${PLAY_IDS.has(id) ? `<section class="sec play-card"><h2>🎮 الأسئلة بقت باللعب</h2><p>بنتعلّم هنا بالصورة والصوت: بنشوف الحرف، وبنسمع الكلمة، وبنختار الصورة الصح من تلات صور — من غير قراءة ولا كتابة.</p><p class="cta-wrap play-wrap" style="margin:14px 0 0"><a class="cta play" href="/kanz/play/?lesson=${id}">🎮 العب بالصور</a></p></section>\n` : ""}<section class="sec quiz"><h2>أسئلة الدرس (كل الأسئلة — <bdi dir="ltr">${total}</bdi>)</h2><p class="note">جاوبها هنا للتدريب، أو افتح الدرس كامل في التطبيق عشان تسجّل نجومك.</p>
${quiz}</section><p class="cta-wrap"><a class="cta" href="/kanz/#/l/${id}">حلّ الدرس كامل في التطبيق ←</a></p>
${pager}
</main>
<footer><p dir="rtl">© ٢٠٢٦ كنز — إعداد عبدالرحمن الشهابي · النسخة الرسمية: abdelrahmanelshaby28-jpg.github.io/kanz</p></footer>
<script src="/kanz/assets/share.js?v=${SHARE_VER}" defer></script>
<script src="../../assets/summaries.js" data-lesson="${id}" data-grade="${m.grade}" data-subject="${m.subject}" defer></script>
</body>
</html>
`;
}

/* ---------- ٤) التشغيل ---------- */
const ids = ONLY ? ONLY.split(",").map(s => s.trim()).filter(Boolean)
  : FILE ? Object.keys(meta).filter(id => meta[id].file === FILE)
  : Object.keys(meta);
let written = 0, same = 0, noLesson = 0;
const writtenIds = [];
for (const id of ids) {
  const html = pageHtml(id);
  if (!html) { noLesson++; continue; }
  const dir = path.join(OUTROOT, id);
  const file = path.join(dir, "index.html");
  let old = null;
  try { old = fs.readFileSync(file, "utf8"); } catch (e) { }
  if (old === html) { same++; continue; }
  if (!DRY) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(file, html); }
  written++; writtenIds.push(id);
}
console.log(JSON.stringify({ total: ids.length, written, same, noLesson, errs: errs.slice(0, 5), errCount: errs.length, sample: writtenIds.slice(0, 10) }, null, 1));
