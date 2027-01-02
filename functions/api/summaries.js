// ملخصات الطلبة — استقبال الملخص وعرض المنشور منه.
// كل ملخص يدخل «قيد المراجعة». مفيش نشر أوتوماتيك في أي حال.

const MIN_BODY = 40;
const MAX_BODY = 1200;
const MAX_NAME = 24;
const LESSON_RE = /^[a-z0-9][a-z0-9-]{1,60}$/;
const CODE_RE = /^[a-z0-9_]{0,24}$/;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PER_DEVICE = 3;
const MAX_PER_IP = 12;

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

const json = (data, status = 200, cache = 'no-store') =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache },
  });

const clean = (s) =>
  String(s == null ? '' : s)
    .replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

const toLatinDigits = (s) =>
  s
    .replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (c) => String(c.charCodeAt(0) - 0x06f0));

const hasLink = (t) =>
  /(https?:\/\/|www\.|t\.me|wa\.me|@[A-Za-z0-9_]{3,}|\b[A-Za-z0-9-]{2,}\.(com|net|org|info|me|ly|link|site|xyz|online|app|io|co|tv)\b)/i.test(t);

const hasPhone = (t) => /(?:\+?\d[\s\-().]{0,2}){9,}/.test(toLatinDigits(t));

function nameError(n) {
  if (n.length < 2) return 'name_short';
  if (n.length > MAX_NAME) return 'name_long';
  if (!/^[\p{L}\p{M}\s.'\-]+$/u.test(n)) return 'name_chars';
  const letters = (n.match(/\p{L}/gu) || []).length;
  if (letters < 2) return 'name_short';
  return null;
}

function bodyError(b) {
  if ((b.match(/\p{L}/gu) || []).length < 20) return 'body_short';
  if (b.length > MAX_BODY) return 'body_long';
  if (hasLink(b)) return 'body_link';
  if (hasPhone(b)) return 'body_phone';
  return null;
}

async function sha(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const getHandler = async ({ request, env }) => {
  const url = new URL(request.url);
  const lesson = clean(url.searchParams.get('lesson')).toLowerCase();
  if (!LESSON_RE.test(lesson)) return json({ ok: false, error: 'bad_lesson' }, 400);
  if (!env.DB) return json({ ok: false, error: 'not_configured' }, 500);
  try {
    const { results } = await env.DB.prepare(
      "SELECT student_name, body, created_at FROM summaries WHERE lesson_id = ? AND status = 'published' ORDER BY created_at DESC LIMIT 20"
    )
      .bind(lesson)
      .all();
    return json({ ok: true, items: results || [] }, 200, 'public, max-age=30');
  } catch (e) {
    return json({ ok: false, error: 'server' }, 500);
  }
};

const postHandler = async ({ request, env }) => {
  if (!env.DB) return json({ ok: false, error: 'not_configured' }, 500);

  let data;
  try {
    data = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // فخ للبوتات: خانة مخفية + وقت فتح الصفحة
  if (clean(data.hp)) return json({ ok: false, error: 'spam' }, 400);
  const opened = Number(data.t) || 0;
  if (!opened || Date.now() - opened < 3000) return json({ ok: false, error: 'too_fast' }, 400);

  const lesson = clean(data.lesson).toLowerCase();
  if (!LESSON_RE.test(lesson)) return json({ ok: false, error: 'bad_lesson' }, 400);

  const grade = clean(data.grade).toLowerCase();
  const subject = clean(data.subject).toLowerCase();
  if (!CODE_RE.test(grade) || !CODE_RE.test(subject)) return json({ ok: false, error: 'bad_request' }, 400);

  const name = clean(data.name);
  const ne = nameError(name);
  if (ne) return json({ ok: false, error: ne }, 400);

  const body = clean(data.body);
  const be = bodyError(body);
  if (be) return json({ ok: false, error: be }, 400);

  const deviceRaw = clean(data.device).slice(0, 80);
  if (deviceRaw.length < 8) return json({ ok: false, error: 'bad_request' }, 400);

  const salt = env.HASH_SALT || 'kanz';
  const deviceHash = await sha(salt + '|d|' + deviceRaw);
  const ip = request.headers.get('cf-connecting-ip') || '';
  const ipHash = await sha(salt + '|i|' + ip);

  const now = new Date();
  const nowIso = now.toISOString();
  const since = new Date(now.getTime() - DAY_MS).toISOString();

  try {
    const d = await env.DB.prepare(
      'SELECT COUNT(*) AS n FROM summaries WHERE device_hash = ? AND created_at > ?'
    )
      .bind(deviceHash, since)
      .first();
    if (d && d.n >= MAX_PER_DEVICE) return json({ ok: false, error: 'limit_device' }, 429);

    const i = await env.DB.prepare(
      'SELECT COUNT(*) AS n FROM summaries WHERE ip_hash = ? AND created_at > ?'
    )
      .bind(ipHash, since)
      .first();
    if (i && i.n >= MAX_PER_IP) return json({ ok: false, error: 'limit_ip' }, 429);

    const dup = await env.DB.prepare(
      "SELECT id FROM summaries WHERE device_hash = ? AND lesson_id = ? AND body = ? AND created_at > ? LIMIT 1"
    )
      .bind(deviceHash, lesson, body, since)
      .first();
    if (dup) return json({ ok: false, error: 'duplicate' }, 409);

    await env.DB.prepare(
      "INSERT INTO summaries (lesson_id, grade_id, subject_id, student_name, body, body_len, status, created_at, device_hash, ip_hash) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)"
    )
      .bind(lesson, grade, subject, name, body, body.length, nowIso, deviceHash, ipHash)
      .run();

    return json({ ok: true, queued: true });
  } catch (e) {
    return json({ ok: false, error: 'server' }, 500);
  }
};

export const onRequestGet = withCors(getHandler);
export const onRequestPost = withCors(postHandler);
