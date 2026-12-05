import nodemailer, { type Transporter } from 'nodemailer';
import mysql from 'mysql2/promise';
import { buildDemoEmail } from '@/components/demo-email';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const recipient = process.env.UCXO_DEMO_TO?.trim() || 'sales@ubossai.com';
const sizes = new Set(['1–50', '51–200', '201–500', '501–1,000', '1,001–5,000', '5,001–10,000', '10,000+']);
const interests = new Set(['demo', 'pilot', 'partner']);
const erps = new Set(['', 'SAP', 'Oracle', 'Other ERP', 'No ERP']);
const emailPattern = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

type Field = { required?: boolean; max: number; allowed?: Set<string>; pattern?: RegExp; multiline?: boolean };
const fields: Record<string, Field> = {
  first_name: { required: true, max: 80 },
  last_name: { required: true, max: 80 },
  email: { required: true, max: 254, pattern: emailPattern },
  company: { required: true, max: 160 },
  job_title: { required: true, max: 120 },
  company_size: { required: true, max: 20, allowed: sizes },
  country: { required: true, max: 100 },
  interest: { max: 10, allowed: interests },
  erp: { max: 20, allowed: erps },
  goals: { max: 3000, multiline: true },
  preferred_date: { max: 10, pattern: /^\d{4}-\d{2}-\d{2}$/ },
  preferred_time: { max: 5, pattern: /^\d{2}:\d{2}$/ },
  time_zone: { max: 64, pattern: /^[A-Za-z0-9_+\-/]+$/ },
};
type DemoRequest = Record<keyof typeof fields, string>;

function validate(input: unknown): DemoRequest | undefined {
  if (!input || typeof input !== 'object') return undefined;
  const source = input as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const [name, rule] of Object.entries(fields)) {
    const raw = source[name];
    if (raw !== undefined && typeof raw !== 'string') return undefined;
    let value = (raw ?? '').trim();
    // Strip control characters; keep line breaks only where multi-line text is expected.
    value = rule.multiline ? value.replace(/[^\P{Cc}\n\t]/gu, '') : value.replace(/\p{Cc}/gu, ' ');
    if (!value) {
      if (rule.required) return undefined;
      result[name] = '';
      continue;
    }
    if (value.length > rule.max) return undefined;
    if (rule.allowed && !rule.allowed.has(value)) return undefined;
    if (rule.pattern && !rule.pattern.test(value)) return undefined;
    result[name] = value;
  }
  if (result.preferred_time && !result.preferred_date) return undefined;
  if (!result.interest) result.interest = 'demo';
  return result as DemoRequest;
}

// A small per-instance limit so the form cannot be used to flood the sales inbox.
const recent = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), windowMs = 10 * 60 * 1000;
  const hits = (recent.get(ip) ?? []).filter(time => now - time < windowMs);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) for (const [key, times] of recent) if (now - times[times.length - 1] > windowMs) recent.delete(key);
  return hits.length > 5;
}

let pool: mysql.Pool | undefined;
let tableReady: Promise<unknown> | undefined;
function database() {
  // UCXO_DB_* overrides the DB_* variables Hostinger writes when it sets up a website database.
  const env = process.env;
  const user = env.UCXO_DB_USER || env.DB_USER, name = env.UCXO_DB_NAME || env.DB_NAME;
  if (!user || !name) return undefined;
  // On Hostinger the app reaches MySQL on the same server; the srvNNNN.hstgr.io host is for remote access only.
  const host = env.UCXO_DB_HOST || (env.DB_HOST && /^[d.:]+$/.test(env.DB_HOST) ? env.DB_HOST : '127.0.0.1');
  pool ??= mysql.createPool({
    host,
    port: Number(env.UCXO_DB_PORT || env.DB_PORT) || 3306,
    user,
    password: env.UCXO_DB_PASSWORD || env.DB_PASSWORD,
    database: name,
    connectionLimit: 3,
    charset: 'utf8mb4',
  });
  tableReady ??= pool.query(`CREATE TABLE IF NOT EXISTS demo_requests (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    email VARCHAR(254) NOT NULL,
    company VARCHAR(160) NOT NULL,
    job_title VARCHAR(120) NOT NULL,
    company_size VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    interest VARCHAR(10) NOT NULL,
    erp VARCHAR(20) NOT NULL DEFAULT '',
    goals TEXT,
    preferred_date VARCHAR(10) NOT NULL DEFAULT '',
    preferred_time VARCHAR(5) NOT NULL DEFAULT '',
    time_zone VARCHAR(64) NOT NULL DEFAULT '',
    locale VARCHAR(16) NOT NULL DEFAULT '',
    emailed TINYINT(1) NOT NULL DEFAULT 0
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`).catch(error => { tableReady = undefined; throw error; });
  return { pool, ready: tableReady };
}

async function save(request: DemoRequest, locale: string) {
  const db = database();
  if (!db) return undefined;
  await db.ready;
  const columns = Object.keys(fields);
  const [result] = await db.pool.execute<mysql.ResultSetHeader>(
    `INSERT INTO demo_requests (${columns.join(', ')}, locale) VALUES (${columns.map(() => '?').join(', ')}, ?)`,
    [...columns.map(name => request[name]), locale],
  );
  return result.insertId;
}

let transport: Transporter | undefined;
async function send(request: DemoRequest) {
  const { UCXO_SMTP_HOST, UCXO_SMTP_PORT, UCXO_SMTP_USER, UCXO_SMTP_PASSWORD, UCXO_MAIL_FROM } = process.env;
  if (!UCXO_SMTP_USER || !UCXO_SMTP_PASSWORD) throw new Error('SMTP is not configured');
  const port = Number(UCXO_SMTP_PORT) || 465;
  transport ??= nodemailer.createTransport({
    host: UCXO_SMTP_HOST || 'smtp.hostinger.com',
    port,
    secure: port === 465,
    auth: { user: UCXO_SMTP_USER, pass: UCXO_SMTP_PASSWORD },
  });
  const message = buildDemoEmail(request);
  const name = `${request.first_name} ${request.last_name}`;
  await transport.sendMail({
    from: { name: 'UCXO.ai website', address: UCXO_MAIL_FROM?.trim() || UCXO_SMTP_USER },
    to: recipient,
    replyTo: { name, address: request.email },
    subject: message.subject,
    text: message.body,
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== request.headers.get('host')) return Response.json({ ok: false }, { status: 403 });
  if (!request.headers.get('content-type')?.includes('application/json')) return Response.json({ ok: false }, { status: 415 });

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 20000) return Response.json({ ok: false }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  // Bots fill the hidden field; give them a normal-looking reply and do nothing.
  if (typeof body._honey === 'string' && body._honey) return Response.json({ ok: true });

  const details = validate(body);
  if (!details) return Response.json({ ok: false, error: 'invalid' }, { status: 400 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  if (limited(ip)) return Response.json({ ok: false, error: 'rate-limited' }, { status: 429 });

  const locale = typeof body.locale === 'string' && /^[A-Za-z-]{2,16}$/.test(body.locale) ? body.locale : '';
  let id: number | undefined, saved = false, emailed = false;
  try {
    id = await save(details, locale);
    saved = id !== undefined;
  } catch (error) {
    console.error('[demo-request] could not save request', error);
  }
  try {
    await send(details);
    emailed = true;
  } catch (error) {
    console.error('[demo-request] could not email request', error);
  }
  if (id !== undefined && emailed) {
    try { await database()?.pool.execute('UPDATE demo_requests SET emailed = 1 WHERE id = ?', [id]); }
    catch (error) { console.error('[demo-request] could not mark request as emailed', error); }
  }
  // Sales only learns of a request by email, so without one the browser falls back to an email draft
  // (the request stays saved when the database worked).
  if (!emailed) return Response.json({ ok: false, error: 'unavailable', saved }, { status: 503 });
  return Response.json({ ok: true });
}
