/* m1 (prep 1) math + math_en - unit 3 addition: polygons */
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
  const both = (n, fn) => { make(`m1-math-3-${n}`, false, fn(false)); make(`m1-me-3-${n}`, true, fn(true)); };

  const neg = n => n < 0 ? "−" + (-n) : String(n);
  // ===== 6) المضلعات =====
  both(6, en => {
    const S = (a, e) => en ? e : a;
    const NAME = [[3, S("المثلث", "triangle")], [4, S("الشكل الرباعي", "quadrilateral")], [5, S("الخماسي", "pentagon")], [6, S("السداسي", "hexagon")], [7, S("السباعي", "heptagon")], [8, S("الثماني", "octagon")], [9, S("التساعي", "nonagon")], [10, S("العشاري", "decagon")]];
    const nameOf = n => NAME.find(x => x[0] === n)[1];
    const NS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const N8 = [3, 4, 5, 6, 8, 9, 10, 12];
    const sumIn = n => (n - 2) * 180;
    return {
      title: S("المضلعات", "Polygons"),
      intro: S("المضلع شكل مغلق من قطع مستقيمة، ومجموع زواياه الداخلية (n − 2) × 180، وخارجه 360 دائمًا. 🔷", "A polygon is a closed shape made of straight sides. Its interior angles add up to (n − 2) × 180 and its exterior angles to 360. 🔷"),
      sections: [{ icon: "🔷", h: S("قوانين المضلع", "Polygon rules"), html: S("<ul><li>مجموع قياسات الزوايا الداخلية = (n − 2) × 180°.</li><li>مجموع قياسات الزوايا الخارجية = 360° لكل مضلع.</li><li>المضلع المنتظم: أضلاعه متساوية وزواياه متساوية.</li><li>الزاوية الداخلية في المنتظم = (n − 2) × 180 ÷ n، والخارجية = 360 ÷ n.</li><li>عدد الأقطار = n(n − 3) ÷ 2، ومن كل رأس تُرسم (n − 3) أقطار.</li></ul>", "<ul><li>Interior angles add up to (n − 2) × 180°.</li><li>Exterior angles add up to 360° for every polygon.</li><li>A regular polygon has equal sides and equal angles.</li><li>Interior angle of a regular polygon = (n − 2) × 180 ÷ n; exterior = 360 ÷ n.</li><li>Number of diagonals = n(n − 3) ÷ 2, and (n − 3) diagonals from each vertex.</li></ul>") },
        { icon: "📐", h: S("أسماء المضلعات", "Names of polygons"), html: S("<p>3 مثلث، 4 رباعي، 5 خماسي، 6 سداسي، 7 سباعي، 8 ثماني، 9 تساعي، 10 عشاري.</p>", "<p>3 triangle, 4 quadrilateral, 5 pentagon, 6 hexagon, 7 heptagon, 8 octagon, 9 nonagon, 10 decagon.</p>") }],
      terms: [
        { t: S("المضلع", "polygon"), d: S("شكل مغلق تحيط به قطع مستقيمة", "a closed shape made of straight sides") },
        { t: S("المضلع المنتظم", "regular polygon"), d: S("مضلع أضلاعه وزواياه متساوية", "a polygon with equal sides and equal angles") },
        { t: S("القطر", "diagonal"), d: S("قطعة تصل رأسين غير متجاورين", "a segment joining two non-adjacent vertices") },
        { t: S("الزاوية الخارجية", "exterior angle"), d: S("الزاوية بين ضلع وامتداد الضلع المجاور", "the angle between a side and the extension of the next side") }
      ],
      levels: [
        [S("الاسم وعدد الأضلاع", "Names and sides"), () => {
          const n = pick(NAME.map(x => x[0]));
          if (rnd() < 0.5) {
            const others = NAME.filter(x => x[0] !== n).map(x => x[1]);
            return C(S(`مضلع له ${n} أضلاع. اسمه:`, `A polygon with ${n} sides is a:`), [nameOf(n), ...shuf(others).slice(0, 3)], "");
          }
          const others = NAME.filter(x => x[0] !== n).map(x => String(x[0]));
          return M(S(`${nameOf(n)} عدد أضلاعه:`, `How many sides has a ${nameOf(n)}?`), n, shuf(others).slice(0, 3).map(Number), "");
        }],
        [S("مجموع الزوايا الداخلية", "Sum of interior angles"), () => { const n = pick(NS); return M(S(`مجموع قياسات الزوايا الداخلية لمضلع له ${n} أضلاع =`, `The sum of the interior angles of a polygon with ${n} sides =`), sumIn(n), [n * 180, (n - 1) * 180, 360], `(${n} − 2) × 180 = ${sumIn(n)}`); }],
        [S("عدد الأضلاع من المجموع", "Sides from the sum"), () => { const n = pick(NS); return M(S(`مجموع قياسات الزوايا الداخلية لمضلع = ${sumIn(n)}°. عدد أضلاعه:`, `The interior angles of a polygon add up to ${sumIn(n)}°. How many sides?`), n, [n + 1, n > 3 ? n - 1 : n + 2, n + 2], `${sumIn(n)} ÷ 180 + 2 = ${n}`); }],
        [S("زوايا المضلع المنتظم", "Angles of a regular polygon"), () => {
          const n = pick(N8), inner = sumIn(n) / n, outer = 360 / n;
          if (rnd() < 0.5) return M(S(`قياس الزاوية الداخلية في مضلع منتظم له ${n} أضلاع =`, `The interior angle of a regular polygon with ${n} sides =`), inner, [outer, sumIn(n), 180], `${sumIn(n)} ÷ ${n} = ${inner}`);
          return M(S(`قياس الزاوية الخارجية في مضلع منتظم له ${n} أضلاع =`, `The exterior angle of a regular polygon with ${n} sides =`), outer, [inner, 180 - outer, 360], `360 ÷ ${n} = ${outer}`);
        }],
        [S("عدد الأقطار", "Number of diagonals"), () => { const n = pick([5, 6, 7, 8, 9, 10, 11, 12, 13, 14]); const d = n * (n - 3) / 2; return M(S(`عدد أقطار مضلع له ${n} أضلاع =`, `The number of diagonals of a polygon with ${n} sides =`), d, [n * (n - 3), n - 3, n], `n(n − 3) ÷ 2 = ${n} × ${n - 3} ÷ 2 = ${d}`); }],
        [S("الأقطار من رأس واحدة", "Diagonals from one vertex"), () => { const n = pick([5, 6, 7, 8, 9, 10, 11, 12, 13, 14]); return M(S(`عدد الأقطار التي تُرسم من رأس واحدة في مضلع له ${n} أضلاع =`, `How many diagonals can be drawn from one vertex of a polygon with ${n} sides?`), n - 3, [n, n - 2, n * (n - 3) / 2], `n − 3 = ${n - 3}`); }],
        [S("المنتظم أم لا؟", "Regular or not?"), () => {
          const n = pick(N8), a = sumIn(n) / n, ok = rnd() < 0.5;
          return T(S(`مضلع له ${n} أضلاع متساوية، وقياس كل زاوية داخلية ${ok ? a : a + 5}°. هل هو منتظم؟`, `A polygon has ${n} equal sides and each interior angle is ${ok ? a : a + 5}°. Is it regular?`), ok, S(`في المنتظم قياس الزاوية = ${a}°`, `In a regular polygon the angle is ${a}°`));
        }],
        [S("مجموع الزوايا الخارجية", "Sum of exterior angles"), () => { const n = pick(NS); return M(S(`مجموع قياسات الزوايا الخارجية لمضلع له ${n} أضلاع =`, `The sum of the exterior angles of a polygon with ${n} sides =`), 360, [sumIn(n), 180, 360 * n], S("مجموع الزوايا الخارجية 360° لكل مضلع", "the exterior angles always add up to 360°")); }],
        [S("الداخلية والخارجية معًا", "Interior plus exterior"), () => { const n = pick(NS); return M(S(`مجموع قياسات الزوايا الداخلية والخارجية لمضلع له ${n} أضلاع معًا =`, `The interior and exterior angles of a polygon with ${n} sides add up to`), sumIn(n) + 360, [sumIn(n), 720, 360 * n], `${sumIn(n)} + 360 = ${sumIn(n) + 360}`); }],
        [S("التحدي الكبير", "Big challenge"), () => {
          const n = pick(N8), inner = sumIn(n) / n, outer = 360 / n, k = ri(0, 2);
          if (k === 0) return M(S(`مضلع منتظم له ${n} أضلاع. الفرق بين الزاوية الداخلية والخارجية =`, `A regular polygon has ${n} sides. Interior angle minus exterior angle =`), inner - outer, [inner + outer, inner, outer], `${inner} − ${outer} = ${inner - outer}`);
          if (k === 1) return M(S(`مضلع منتظم قياس زاويته الداخلية ${inner}°. عدد أضلاعه:`, `A regular polygon has an interior angle of ${inner}°. How many sides?`), n, [n + 1, n > 3 ? n - 1 : n + 2, n + 2], `360 ÷ (180 − ${inner}) = ${n}`);
          return M(S(`مضلع منتظم قياس زاويته الخارجية ${outer}°. عدد أضلاعه:`, `A regular polygon has an exterior angle of ${outer}°. How many sides?`), n, [n + 1, n > 3 ? n - 1 : n + 2, n + 2], `360 ÷ ${outer} = ${n}`);
        }]
      ]
    };
  });
})();
