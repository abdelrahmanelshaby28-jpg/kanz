/* p2 math + math_en - chapter 9 (built by tools/asm2.ps1 from the shared math header) */
(() => {
  // ---------- أدوات مشتركة ----------
  let seed = 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = a => a[Math.floor(rnd() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const f = n => typeof n === "number" ? n.toLocaleString("en-US") : String(n);
  const opts = (ans, sugg = []) => {
    const out = [f(ans)];
    const c = sugg.concat(typeof ans === "number" ? [ans + 1, ans * 10, ans + 10, ans - 1, Math.round(ans / 10), ans + 100, ans + 2] : []);
    for (const x of c) { if (typeof x === "number" && (x < 0 || !isFinite(x))) continue; const s = f(x); if (out.length < 4 && !out.includes(s)) out.push(s); }
    return out;
  };
  const M = (q, a, s, e) => ({ q, o: opts(a, s), e: e || "" });
  const T = (q, t, e) => ({ q, t, e: e || "" });
  const C = (q, o, e) => ({ q, o, e: e || "" });
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483646, 7) + 1;
  function make(id, en, spec) {
    seed = hash(id);
    const seen = new Set();
    registerLesson({
      id, lang: en ? "en" : undefined, title: spec.title, intro: spec.intro, sections: spec.sections, terms: spec.terms,
      levels: spec.levels.map(([name, gen]) => {
        const qs = [];
        for (let t = 0; qs.length < 10 && t < 500; t++) { const q = gen(); if (q && !seen.has(q.q) && (!q.o || new Set(q.o).size === 4)) { seen.add(q.q); qs.push(q); } }
        return { name, questions: qs };
      })
    });
  }
  const both = (n, fn) => { make(`p2-math-9-${n}`, false, fn(false)); make(`p2-me-9-${n}`, true, fn(true)); };

  // ===== طرق الحساب الذهني =====
  both(1, en => {
    const S = (a, e) => en ? e : a;
    return {
      title: S("طرق الحساب الذهني", "Mental math strategies"),
      intro: S("نحسب بسرعة في عقولنا بحيل ذكية: نجمع العشرات أولًا، ونكوّن عشرة، ونستخدم الأعداد المتضاعفة. 🧠⚡", "We can add and subtract quickly in our heads with clever tricks: add tens first, make a ten, and use doubles. 🧠⚡"),
      sections: [{ icon: "🧠", h: S("حيل الحساب الذهني", "Mental math tricks"), html: S("<ul><li><b>نجمع العشرات</b>: 34 + 20 = 54 (نغيّر رقم العشرات فقط).</li><li><b>نكوّن عشرة</b>: 8 + 5 = 8 + 2 + 3 = 13.</li><li><b>الضعف وقريبه</b>: 6 + 7 = 6 + 6 + 1 = 13.</li><li><b>نجمع 9</b>: 25 + 9 = 25 + 10 − 1 = 34.</li></ul>", "<ul><li><b>Add tens</b>: 34 + 20 = 54 (only the tens digit changes).</li><li><b>Make a ten</b>: 8 + 5 = 8 + 2 + 3 = 13.</li><li><b>Near doubles</b>: 6 + 7 = 6 + 6 + 1 = 13.</li><li><b>Add 9</b>: 25 + 9 = 25 + 10 − 1 = 34.</li></ul>") }],
      terms: [{ t: S("الحساب الذهني", "mental math"), d: S("الحساب في العقل بدون ورقة", "calculating in your head") }],
      levels: [
        [S("نجمع العشرات", "Add tens"), () => { const a = ri(11, 69), t = ri(1, 3) * 10; return M(`${a} + ${t} = ?`, a + t, [a + t / 10, a + t + 10, a + t - 1], S("نغيّر رقم العشرات فقط.", "Only the tens change.")); }],
        [S("نطرح العشرات", "Subtract tens"), () => { const a = ri(41, 99), t = ri(1, 3) * 10; return M(`${a} − ${t} = ?`, a - t, [a - t / 10, a - t - 10, a - t + 1], ""); }],
        [S("نكوّن عشرة", "Make a ten"), () => { const a = ri(6, 9), b = ri(10 - a + 1, 9); return M(`${a} + ${b} = ?`, a + b, [a + b + 1, a + b - 1, a + b + 10], `${a} + ${10 - a} + ${b - (10 - a)}`); }],
        [S("الأعداد المتضاعفة", "Doubles"), () => { const a = ri(5, 50); return M(`${a} + ${a} = ?`, 2 * a, [2 * a + 1, 2 * a - 2, a + 10], ""); }],
        [S("قريب الضعف", "Near doubles"), () => { const a = ri(5, 40); return M(`${a} + ${a + 1} = ?`, 2 * a + 1, [2 * a, 2 * a + 2, 2 * a + 11], `${a} + ${a} + 1`); }],
        [S("نجمع 9", "Adding 9"), () => { const a = ri(11, 80); return M(`${a} + 9 = ?`, a + 9, [a + 10, a + 8, a + 19], `${a} + 10 − 1`); }],
        [S("أكمل إلى 100", "Make 100"), () => { const a = ri(1, 9) * 10 + pick([0, 5]); if (a >= 100) return null; return M(`${a} + □ = 100`, 100 - a, [100 - a + 10, a, 100 - a - 5], ""); }],
        [S("نجمع المئات", "Add hundreds"), () => { const a = ri(101, 699), h = ri(1, 3) * 100; return M(`${a} + ${h} = ?`, a + h, [a + h / 10, a + h + 100, a + h - 1], S("نغيّر رقم المئات فقط.", "Only the hundreds change.")); }],
        [S("صح أم خطأ؟", "True or false?"), () => { const a = ri(11, 80), ok = rnd() < 0.5; return T(`${a} + 9 = ${ok ? a + 9 : a + 10}`, ok, `${a} + 10 − 1 = ${a + 9}`); }],
        [S("التحدي الكبير", "Big challenge"), () => { const a = ri(15, 45), b = ri(15, 45); const ra = Math.round(a / 10) * 10; return M(`${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 1, ra + b], ""); }]
      ]
    };
  });
})();
