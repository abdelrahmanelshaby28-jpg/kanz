// مراجعة ملخصات الطلبة — محمي بمفتاح في الهيدر.
// الموافقة على كل ملخص لوحده. مفيش نشر جماعي ولا أوتوماتيك.

const MAX_BODY = 1200;

// CORS: الموقع على GitHub Pages والـAPI على Cloudflare، فالصفحات بتبعت له هنا.
const DEFAULT_ORIGINS = [
  'https://abdelrahmanelshaby28-jpg.github.io',
  'https://kanz-lessons.pages.dev',
  'https://kanz-summaries-lab.pages.dev',
  'https://kanz-api.pages.dev'
];

function corsHeaders(request, env) {
  const origin = request.headers.get('origin') || '';
  const extra = String((env && env.ALLOWED_ORIGINS) || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const list = extra.length ? extra : DEFAULT_ORIGINS;
  const h = {
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type, x-review-key',
    'access-control-max-age': '86400',
    vary: 'origin'
  };
  if (origin && list.includes(origin)) h['access-control-allow-origin'] = origin;
  return h;
}

export const onRequestOptions = async ({ request, env }) =>
  new Response(null, { status: 204, headers: corsHeaders(request, env) });

function withCors(handler) {
  return async (ctx) => {
    const res = await handler(ctx);
    const headers = new Headers(res.headers);
    const c = corsHeaders(ctx.request, ctx.env);
    for (const k of Object.keys(c)) headers.set(k, c[k]);
    return new Response(res.body, { status: res.status, headers });
  };
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const clean = (s) =>
  String(s == null ? '' : s)
    .replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a.length || !b.length) return false;
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

function authorized(request, env) {
  if (!env.REVIEW_KEY) return false;
  return safeEqual(request.headers.get('x-review-key') || '', env.REVIEW_KEY);
}

const getHandler = async ({ request, env }) => {
  if (!env.REVIEW_KEY) return json({ ok: false, error: 'not_configured' }, 503);
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.DB) return json({ ok: false, error: 'not_configured' }, 500);

  const url = new URL(request.url);
  const status = clean(url.searchParams.get('status') || 'pending');
  const allowed = ['pending', 'published', 'rejected'];
  if (!allowed.includes(status)) return json({ ok: false, error: 'bad_status' }, 400);
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get('limit')) || 40));
  const format = clean(url.searchParams.get('format') || 'json');

  // تصدير قائمة عمل لصياغة الأسئلة من نص الكتاب (مش من كلام الطالب)
  if (format === 'md') {
    try {
      const { results } = await env.DB.prepare(
        "SELECT lesson_id, student_name, body, created_at FROM summaries WHERE status = 'published' ORDER BY lesson_id, created_at LIMIT 200"
      ).all();
      const rows = results || [];
      const lines = [
        '# ملخصات منشورة — قائمة عمل الأسئلة',
        '',
        'قاعدة: الأسئلة تُصاغ من **نص الكتاب في الدرس**، مش من كلام الطالب. الملخص بيقولنا الطالب فهم إيه، مش مصدر للمعلومة.',
        'كل سؤال يمر على نفس بوابات الجودة قبل النشر (الإجابة الصحيحة من النص، ومفيش سؤال إجابته مش في الاختيارات).',
        ''
      ];
      let last = '';
      for (const r of rows) {
        if (r.lesson_id !== last) {
          lines.push('', '## الدرس: ' + r.lesson_id, '', 'نص الدرس: /l/' + r.lesson_id + '/', '');
          last = r.lesson_id;
        }
        lines.push('- **' + r.student_name + '** (' + String(r.created_at).slice(0, 10) + '): ' + r.body);
      }
      return new Response(lines.join('\n') + '\n', {
        headers: { 'content-type': 'text/markdown; charset=utf-8', 'cache-control': 'no-store' }
      });
    } catch (e) {
      return json({ ok: false, error: 'server' }, 500);
    }
  }

  try {
    const { results } = await env.DB.prepare(
      'SELECT id, lesson_id, grade_id, subject_id, student_name, body, status, created_at, reviewed_at, note FROM summaries WHERE status = ? ORDER BY created_at ASC LIMIT ?'
    )
      .bind(status, limit)
      .all();

    const counts = await env.DB.prepare(
      'SELECT status, COUNT(*) AS n FROM summaries GROUP BY status'
    ).all();

    const c = { pending: 0, published: 0, rejected: 0 };
    for (const row of counts.results || []) c[row.status] = row.n;

    return json({ ok: true, status, counts: c, items: results || [] });
  } catch (e) {
    return json({ ok: false, error: 'server' }, 500);
  }
};

const postHandler = async ({ request, env }) => {
  if (!env.REVIEW_KEY) return json({ ok: false, error: 'not_configured' }, 503);
  if (!authorized(request, env)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!env.DB) return json({ ok: false, error: 'not_configured' }, 500);

  let data;
  try {
    data = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const id = Number(data.id);
  const action = clean(data.action);
  if (!Number.isInteger(id) || id <= 0) return json({ ok: false, error: 'bad_id' }, 400);
  if (!['approve', 'reject'].includes(action)) return json({ ok: false, error: 'bad_action' }, 400);

  const note = clean(data.note).slice(0, 200);
  const edited = clean(data.body);
  const nowIso = new Date().toISOString();

  try {
    const row = await env.DB.prepare('SELECT id, status FROM summaries WHERE id = ?').bind(id).first();
    if (!row) return json({ ok: false, error: 'not_found' }, 404);

    if (action === 'approve') {
      if (edited) {
        if (edited.length > MAX_BODY) return json({ ok: false, error: 'body_long' }, 400);
        await env.DB.prepare(
          "UPDATE summaries SET body = ?, body_len = ?, status = 'published', reviewed_at = ?, note = ? WHERE id = ?"
        )
          .bind(edited, edited.length, nowIso, note, id)
          .run();
      } else {
        await env.DB.prepare(
          "UPDATE summaries SET status = 'published', reviewed_at = ?, note = ? WHERE id = ?"
        )
          .bind(nowIso, note, id)
          .run();
      }
      return json({ ok: true, id, status: 'published', edited: !!edited });
    }

    await env.DB.prepare(
      "UPDATE summaries SET status = 'rejected', reviewed_at = ?, note = ? WHERE id = ?"
    )
      .bind(nowIso, note, id)
      .run();
    return json({ ok: true, id, status: 'rejected' });
  } catch (e) {
    return json({ ok: false, error: 'server' }, 500);
  }
};

export const onRequestGet = withCors(getHandler);
export const onRequestPost = withCors(postHandler);
