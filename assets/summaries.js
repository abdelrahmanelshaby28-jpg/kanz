/* ملخصات الطلبة — قسم في صفحة الدرس: عرض المنشور + فورم الإرسال.
   كل ملخص يدخل المراجعة الأول. مفيش نشر أوتوماتيك. */
(function () {
  "use strict";
  if (window.KanzSummaries) return;
  var SELF = document.currentScript;

  var CSS = [
    ".ks{background:var(--card,#fff);border:2px solid var(--line,#efe6d6);border-radius:var(--radius,20px);box-shadow:var(--shadow,0 6px 0 rgba(43,33,64,.08));padding:16px 18px;margin:18px 0;font-family:inherit}",
    ".ks *{box-sizing:border-box}",
    ".ks-h{margin:0 0 6px;font-size:20px;line-height:1.5;color:var(--ink,#2b2140)}",
    ".ks-lead{margin:0 0 14px;color:var(--muted,#6f6787);font-size:15px;line-height:1.7}",
    ".ks-sub{margin:0 0 8px;font-size:16px;color:var(--ink,#2b2140)}",
    ".ks-list{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:10px}",
    ".ks-item{background:var(--bg,#fff8ec);border:1px solid var(--line,#efe6d6);border-radius:14px;padding:12px 14px}",
    ".ks-who{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;margin:0 0 6px}",
    ".ks-name{font-weight:700;color:var(--primary-dark,#4c22b8)}",
    ".ks-when{font-size:13px;color:var(--muted,#6f6787)}",
    ".ks-text{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8}",
    ".ks-empty{margin:0 0 16px;color:var(--muted,#6f6787);font-size:15px}",
    ".ks-form{display:grid;gap:10px;border-top:1px dashed var(--line,#efe6d6);padding-top:14px}",
    ".ks-label{font-weight:700;font-size:15px;color:var(--ink,#2b2140)}",
    ".ks-input{width:100%;min-height:48px;padding:10px 14px;border:2px solid var(--line,#efe6d6);border-radius:14px;background:#fff;color:var(--ink,#2b2140);font:inherit;font-size:16px}",
    ".ks-area{min-height:140px;resize:vertical;line-height:1.8}",
    ".ks-input:focus-visible,.ks-btn:focus-visible,.ks-tab:focus-visible{outline:3px solid var(--primary,#6c3ce9);outline-offset:2px}",
    ".ks-meta{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:space-between;align-items:baseline}",
    ".ks-count{font-size:13px;color:var(--muted,#6f6787);font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate}",
    ".ks-hint{margin:0;font-size:13px;line-height:1.6;color:var(--muted,#6f6787);flex:1 1 220px}",
    ".ks-btn{min-height:52px;padding:12px 22px;border:0;border-radius:999px;background:var(--primary,#6c3ce9);color:#fff;font:inherit;font-weight:800;font-size:17px;cursor:pointer;box-shadow:0 4px 0 var(--primary-dark,#4c22b8)}",
    ".ks-btn:active{transform:translateY(1px);box-shadow:0 2px 0 var(--primary-dark,#4c22b8)}",
    ".ks-btn[disabled]{opacity:.6;cursor:default;box-shadow:none}",
    ".ks-msg{margin:0;font-size:15px;line-height:1.7;min-height:1px}",
    ".ks-msg.ok{color:var(--ok,#0d7a53);background:var(--ok-bg,#e3f8ef);border-radius:12px;padding:10px 12px}",
    ".ks-msg.bad{color:var(--bad,#e5484d);background:var(--bad-bg,#fdecec);border-radius:12px;padding:10px 12px}",
    ".ks-hp{position:absolute!important;width:1px;height:1px;opacity:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);margin:-1px;padding:0;border:0}"
  ].join("\n");

  var ERR = {
    name_short: "اكتب الاسم الأول (حرفين على الأقل).",
    name_long: "الاسم طويل — الاسم الأول بس.",
    name_chars: "الاسم بحروف بس، من غير أرقام أو رموز.",
    body_short: "الملخص قصير جدًا — اكتب ٣ جمل على الأقل بكلامك.",
    body_long: "الملخص أطول من ١٢٠٠ حرف. اختصره شوية.",
    body_link: "ممنوع تحط لينك أو إيميل في الملخص.",
    body_phone: "ممنوع تحط رقم تليفون.",
    limit_device: "بعت ملخصات كتير من الجهاز ده النهاردة. جرّب تاني بكرة.",
    limit_ip: "الحد اليومي وصل. جرّب تاني بكرة.",
    duplicate: "الملخص ده وصلنا قبل كده.",
    too_fast: "استنى لحظة وجرّب تاني.",
    bad_lesson: "الدرس مش معروف. حدّث الصفحة وجرّب تاني.",
    spam: "حصلت مشكلة في الإرسال. جرّب تاني.",
    server: "حصلت مشكلة عندنا. جرّب تاني بعد شوية.",
    not_configured: "الخدمة لسه مش متظبطة.",
    bad_request: "حصلت مشكلة في الإرسال. جرّب تاني."
  };

  var MSG_DEFAULT = "حصلت مشكلة. جرّب تاني بعد شوية.";

  // الموقع ستاتيك على GitHub Pages، والخدمة على Cloudflare.
  // لو الصفحة على نفس خدمة الـAPI بنستخدم نفس الأصل، وغير كده بنروح للـAPI مباشرة.
  // ينفع نغيّرها من الوسم نفسه: data-api="https://..."
  var API_BASE = (function () {
    var explicit = SELF && SELF.getAttribute && SELF.getAttribute("data-api");
    if (explicit) return String(explicit).replace(/\/+$/, "");
    var h = location.hostname || "";
    if (h === "kanz-api.pages.dev") return "";
    return "https://kanz-api.pages.dev";
  })();

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function ensureCss() {
    if (document.getElementById("kanz-sums-css")) return;
    var s = el("style");
    s.id = "kanz-sums-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function deviceId() {
    try {
      var k = "kanz-device";
      var v = localStorage.getItem(k);
      if (!v || v.length < 12) {
        var r = "";
        var buf = new Uint8Array(12);
        (window.crypto || window.msCrypto).getRandomValues(buf);
        for (var i = 0; i < buf.length; i++) r += buf[i].toString(16).padStart(2, "0");
        v = r + Date.now().toString(36);
        localStorage.setItem(k, v);
      }
      return v;
    } catch (e) {
      return "anon-" + Date.now().toString(36) + Math.random().toString(36).slice(2);
    }
  }

  function when(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var days = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (days <= 0) return "النهاردة";
    if (days === 1) return "إمبارح";
    if (days < 30) return "من " + days + " يوم";
    try {
      return d.toLocaleDateString("ar-EG", { day: "numeric", month: "long" });
    } catch (e) {
      return "";
    }
  }

  function mount(container, lesson, grade, subject) {
    if (!container || !lesson) return;
    if (container.getAttribute("data-ks-ready")) return;
    container.setAttribute("data-ks-ready", "1");
    ensureCss();

    var openedAt = Date.now();
    var uid = "ks-" + String(lesson).replace(/[^a-z0-9-]/gi, "");

    var root = el("section", "ks");
    root.setAttribute("dir", "rtl");
    root.setAttribute("aria-labelledby", uid + "-h");

    var h = el("h2", "ks-h", "✍️ ملخصات الطلبة");
    h.id = uid + "-h";
    root.appendChild(h);
    root.appendChild(
      el("p", "ks-lead", "اكتب ملخص الدرس بكلامك. بنراجع الاسم والملخص قبل النشر، ولو اتوافق عليه بيتكتب اسمك عليه.")
    );

    var pub = el("div", "ks-pub");
    pub.hidden = true;
    var pubTitle = el("h3", "ks-sub", "ملخصات منشورة");
    var list = el("ul", "ks-list");
    pub.appendChild(pubTitle);
    pub.appendChild(list);
    root.appendChild(pub);

    var empty = el("p", "ks-empty", "لسه مفيش ملخص منشور للدرس ده — كن أول واحد يبعت ملخصه.");
    root.appendChild(empty);

    var form = el("form", "ks-form");
    form.setAttribute("novalidate", "");

    var nameId = uid + "-name";
    var bodyId = uid + "-body";

    var l1 = el("label", "ks-label", "اسمك (الاسم الأول بس)");
    l1.setAttribute("for", nameId);
    var name = el("input", "ks-input");
    name.id = nameId;
    name.name = "name";
    name.type = "text";
    name.maxLength = 24;
    name.autocomplete = "off";
    name.placeholder = "يوسف";
    name.required = true;

    var l2 = el("label", "ks-label", "ملخص الدرس بكلامك");
    l2.setAttribute("for", bodyId);
    var body = el("textarea", "ks-area ks-input");
    body.id = bodyId;
    body.name = "body";
    body.maxLength = 1200;
    body.rows = 5;
    body.placeholder = "اكتب في ٣ إلى ٥ جمل أهم حاجة في الدرس…";
    body.required = true;

    var meta = el("div", "ks-meta");
    var count = el("span", "ks-count", "٠ / ١٢٠٠");
    count.setAttribute("dir", "ltr");
    var hint = el("p", "ks-hint", "الاسم الأول بس، بدون اسم العيلة أو لينك أو رقم تليفون أو إيميل أو صور");
    meta.appendChild(hint);
    meta.appendChild(count);

    var hp = el("input", "ks-hp");
    hp.name = "hp";
    hp.tabIndex = -1;
    hp.autocomplete = "off";
    hp.setAttribute("aria-hidden", "true");

    var btn = el("button", "ks-btn", "ابعت ملخصك للمراجعة");
    btn.type = "submit";

    var msg = el("p", "ks-msg");
    msg.setAttribute("role", "status");
    msg.setAttribute("aria-live", "polite");

    form.appendChild(l1);
    form.appendChild(name);
    form.appendChild(l2);
    form.appendChild(body);
    form.appendChild(meta);
    form.appendChild(hp);
    form.appendChild(btn);
    form.appendChild(msg);
    root.appendChild(form);
    container.appendChild(root);

    function paintCount() {
      var n = body.value.length;
      count.textContent = n.toLocaleString("ar-EG") + " / ١٢٠٠";
    }
    body.addEventListener("input", paintCount);
    paintCount();

    function say(text, kind) {
      msg.className = "ks-msg" + (kind ? " " + kind : "");
      msg.textContent = text || "";
    }

    function renderItems(items) {
      list.textContent = "";
      if (!items || !items.length) {
        pub.hidden = true;
        empty.hidden = false;
        return;
      }
      empty.hidden = true;
      pub.hidden = false;
      items.slice(0, 8).forEach(function (it) {
        var li = el("li", "ks-item");
        var who = el("div", "ks-who");
        who.appendChild(el("span", "ks-name", it.student_name || "طالب"));
        who.appendChild(el("span", "ks-when", when(it.created_at)));
        li.appendChild(who);
        li.appendChild(el("p", "ks-text", it.body || ""));
        list.appendChild(li);
      });
    }

    var q = API_BASE + "/api/summaries?lesson=" + encodeURIComponent(lesson);
    if (window.fetch) {
      // لو الـAPI مش موجود (الموقع لسه على GitHub مثلًا): نشيل القسم خالص
      // بدل ما نعرض فورم مش شغال.
      var alive = false;
      fetch(q, { headers: { accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error("no api"); return r.json(); })
        .then(function (d) {
          if (!d || !d.ok) throw new Error("no api");
          alive = true;
          renderItems(d.items);
        })
        .catch(function () { if (!alive && root.parentNode) root.parentNode.removeChild(root); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (btn.disabled) return;

      var nm = (name.value || "").trim();
      var tx = (body.value || "").trim();
      if (nm.length < 2) return say(ERR.name_short, "bad");
      if ((tx.match(/\p{L}/gu) || []).length < 20) return say(ERR.body_short, "bad");
      if (/(https?:\/\/|www\.|@[A-Za-z0-9_]{3,})/i.test(tx)) return say(ERR.body_link, "bad");

      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = "بنبعت…";
      say("");

      fetch(API_BASE + "/api/summaries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          lesson: lesson,
          grade: grade || "",
          subject: subject || "",
          name: nm,
          body: tx,
          hp: hp.value,
          t: openedAt,
          device: deviceId()
        })
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false, error: "server" }; }); })
        .then(function (d) {
          if (d && d.ok) {
            form.reset();
            paintCount();
            say("وصلنا ملخصك ✅ هيتراجع، ولو اتوافق عليه هيظهر هنا باسمك.", "ok");
          } else {
            say(ERR[(d && d.error) || ""] || MSG_DEFAULT, "bad");
          }
        })
        .catch(function () { say(MSG_DEFAULT, "bad"); })
        .then(function () {
          btn.disabled = false;
          btn.textContent = old;
        });
    });

    return root;
  }

  window.KanzSummaries = { mount: mount };

  // في صفحات /l/: بنشيل الدرس من data-lesson على السكربت، وبنحط القسم
  // بعد شرح الدرس وقبل الأسئلة.
  function autoMount() {
    var self = SELF;
    if (!self) return;
    var lesson = self.getAttribute("data-lesson");
    if (!lesson) return;
    var grade = self.getAttribute("data-grade") || "";
    var subject = self.getAttribute("data-subject") || "";
    var main = document.querySelector("main") || document.body;
    var host = document.createElement("div");
    var quiz = main.querySelector("section.sec.quiz");
    var cta = main.querySelector(".cta-wrap");
    var anchor = quiz || cta || null;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(host, anchor);
    else main.appendChild(host);
    mount(host, lesson, grade, subject);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoMount);
  else autoMount();
})();
