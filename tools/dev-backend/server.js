// Local development backend. NOT for production.
// Serves the site and emulates the subset of the Supabase Auth (/auth/v1) and PostgREST (/rest/v1) HTTP APIs
// that js/account.js uses, on top of a real local Postgres with supabase/migrations applied. Row-level security
// is enforced by Postgres: every REST query runs as role "authenticated" with the caller's verified JWT claims.
// Accounts are synthetic only: emails must end in .test or be @example.com/.org/.net. Mail goes to an in-memory outbox.
// Usage: see tools/dev-backend/README.md. Requires the "pg" package (install in a scratch dir, set NODE_PATH).
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), { Pool, types } = require('pg');
types.setTypeParser(20, Number); // bigint as number, like PostgREST

const ROOT = path.resolve(__dirname, '../..'), PORT = +process.env.PORT || 8765;
const pool = new Pool({ host: process.env.PGHOST || '/tmp', port: +process.env.PGPORT || 54322, user: 'postgres', database: 'postgres' });
const SECRET = crypto.randomBytes(32); // per run; never stored
const b64u = b => Buffer.from(b).toString('base64url');
const sign = (claims, ttl) => { const h = b64u(JSON.stringify({ alg: 'HS256', typ: 'JWT' })), now = Math.floor(Date.now() / 1000);
  const p = b64u(JSON.stringify({ iat: now, ...(ttl ? { exp: now + ttl } : {}), ...claims })); return `${h}.${p}.${b64u(crypto.createHmac('sha256', SECRET).update(h + '.' + p).digest())}`; };
const verify = t => { const [h, p, s] = String(t || '').split('.'); if (!s) return null;
  const want = b64u(crypto.createHmac('sha256', SECRET).update(h + '.' + p).digest());
  if (s.length !== want.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want))) return null; const c = JSON.parse(Buffer.from(p, 'base64url')); return c.exp && c.exp < Date.now() / 1000 ? null : c; };
const ANON = sign({ role: 'anon', iss: 'polyfive-dev' });
const outbox = [], hits = new Map();
const synthetic = e => /^[^@\s]+@([^@\s]+\.test|example\.(com|org|net))$/i.test(e);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.md': 'text/plain' };

const send = (res, code, body, headers = {}) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers }); res.end(body == null ? '' : JSON.stringify(body)); };
const err = (res, code, error, description) => send(res, code, { error, error_description: description, msg: description });
const readBody = req => new Promise(ok => { let d = ''; req.on('data', c => { d += c; if (d.length > 2e6) req.destroy(); }); req.on('end', () => { try { ok(d ? JSON.parse(d) : {}); } catch (e) { ok(null); } }); });
const userJson = u => ({ id: u.id, aud: 'authenticated', role: 'authenticated', email: u.email, email_confirmed_at: u.email_confirmed_at, user_metadata: u.raw_user_meta_data, created_at: u.created_at });
async function session(u) {
  const refresh = crypto.randomBytes(24).toString('base64url');
  await pool.query("insert into auth.tokens (token, user_id, kind) values ($1, $2, 'refresh')", [refresh, u.id]);
  return { access_token: sign({ sub: u.id, role: 'authenticated', aud: 'authenticated', email: u.email }, 3600), token_type: 'bearer', expires_in: 3600, refresh_token: refresh, user: userJson(u) };
}
const mail = async (u, kind, redirect, origin) => {
  const t = crypto.randomBytes(24).toString('base64url');
  await pool.query('insert into auth.tokens (token, user_id, kind) values ($1, $2, $3)', [t, u.id, kind]);
  outbox.push({ to: u.email, kind, link: `${origin}/auth/v1/verify?token=${t}&type=${kind}&redirect_to=${encodeURIComponent(redirect || origin + '/')}`, at: Date.now() });
};
// Per-IP rate limit on auth endpoints (Supabase applies its own limits in production).
const limited = req => { const k = req.socket.remoteAddress, now = Date.now(), a = (hits.get(k) || []).filter(t => now - t < 60000); a.push(now); hits.set(k, a); return a.length > 60; };

async function auth(req, res, url, origin) {
  if (limited(req)) return err(res, 429, 'over_request_rate_limit', 'Too many requests');
  const route = url.pathname.slice('/auth/v1/'.length), bearer = verify((req.headers.authorization || '').replace(/^Bearer /, ''));
  if (req.method !== 'GET' && (req.headers.apikey !== ANON)) return err(res, 401, 'no_api_key', 'Invalid API key');
  const body = req.method === 'GET' ? {} : await readBody(req); if (!body) return err(res, 400, 'bad_json', 'Invalid JSON');
  if (route === 'signup' && req.method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase(), pw = String(body.password || '');
    if (!synthetic(email)) return err(res, 422, 'email_address_invalid', 'Development mode accepts only synthetic addresses (.test or example.com)');
    if (pw.length < 10) return err(res, 422, 'weak_password', 'Password should be at least 10 characters');
    const meta = body.data && typeof body.data === 'object' ? { age_band: body.data.age_band, display_name: body.data.display_name } : {};
    const ex = await pool.query('select * from auth.users where email = $1', [email]);
    if (ex.rows[0]) return send(res, 200, { id: crypto.randomUUID(), email, user_metadata: {} }); // same response as new signup: no account enumeration
    try {
      const u = (await pool.query("insert into auth.users (email, encrypted_password, raw_user_meta_data) values ($1, crypt($2, gen_salt('bf', 10)), $3) returning *", [email, pw, meta])).rows[0];
      await mail(u, 'signup', body.redirect_to || url.searchParams.get('redirect_to'), origin);
      return send(res, 200, userJson(u));
    } catch (e) { return err(res, 422, 'signup_refused', /age_band/.test(e.message) ? 'Signup requires the age screen' : 'Signup failed'); }
  }
  if (route === 'verify' && req.method === 'GET') {
    const t = url.searchParams.get('token'), type = url.searchParams.get('type'), to = url.searchParams.get('redirect_to') || origin + '/';
    const r = (await pool.query('delete from auth.tokens where token = $1 and kind = $2 and created_at > now() - interval \'1 hour\' returning user_id', [t, type])).rows[0];
    if (!r || (() => { try { return new URL(to).origin !== origin; } catch (e) { return true; } })()) { res.writeHead(303, { Location: origin + '/#error=access_denied&error_description=Link+is+invalid+or+has+expired' }); return res.end(); }
    const u = (await pool.query('update auth.users set email_confirmed_at = coalesce(email_confirmed_at, now()) where id = $1 returning *', [r.user_id])).rows[0];
    const s = await session(u);
    res.writeHead(303, { Location: `${to.split('#')[0]}#access_token=${s.access_token}&refresh_token=${s.refresh_token}&expires_in=3600&token_type=bearer&type=${type}` }); return res.end();
  }
  if (route === 'token' && req.method === 'POST') {
    const g = url.searchParams.get('grant_type');
    if (g === 'password') {
      const u = (await pool.query('select * from auth.users where email = $1 and encrypted_password = crypt($2, encrypted_password)', [String(body.email || '').trim().toLowerCase(), String(body.password || '')])).rows[0];
      if (!u) return err(res, 400, 'invalid_grant', 'Invalid login credentials');
      if (!u.email_confirmed_at) return err(res, 400, 'email_not_confirmed', 'Email not confirmed');
      return send(res, 200, await session(u));
    }
    if (g === 'refresh_token') {
      const r = (await pool.query("delete from auth.tokens where token = $1 and kind = 'refresh' returning user_id", [String(body.refresh_token || '')])).rows[0];
      if (!r) return err(res, 400, 'invalid_grant', 'Invalid Refresh Token');
      return send(res, 200, await session((await pool.query('select * from auth.users where id = $1', [r.user_id])).rows[0]));
    }
    return err(res, 400, 'unsupported_grant_type', 'Unsupported grant type');
  }
  if (route === 'recover' && req.method === 'POST') {
    const u = (await pool.query('select * from auth.users where email = $1', [String(body.email || '').trim().toLowerCase()])).rows[0];
    if (u) await mail(u, 'recovery', body.redirect_to || url.searchParams.get('redirect_to'), origin);
    return send(res, 200, {}); // same answer whether or not the account exists
  }
  if (!bearer || bearer.role !== 'authenticated') return err(res, 401, 'bad_jwt', 'Invalid token');
  if (route === 'user' && req.method === 'GET') { const u = (await pool.query('select * from auth.users where id = $1', [bearer.sub])).rows[0]; return u ? send(res, 200, userJson(u)) : err(res, 404, 'user_not_found', 'User not found'); }
  if (route === 'user' && req.method === 'PUT') {
    if (body.password != null) { if (String(body.password).length < 10) return err(res, 422, 'weak_password', 'Password should be at least 10 characters');
      await pool.query("update auth.users set encrypted_password = crypt($2, gen_salt('bf', 10)) where id = $1", [bearer.sub, String(body.password)]); }
    return send(res, 200, userJson((await pool.query('select * from auth.users where id = $1', [bearer.sub])).rows[0]));
  }
  if (route === 'logout' && req.method === 'POST') { await pool.query("delete from auth.tokens where user_id = $1 and kind = 'refresh'", [bearer.sub]); return send(res, 204, null); }
  return err(res, 404, 'not_found', 'Not found');
}

// PostgREST subset: the exact request shapes js/account.js sends. Filters are whitelisted columns with eq. only.
const TABLES = { profiles: ['id', 'display_name', 'age_band', 'created_at'], user_state: ['user_id', 'state', 'rev', 'updated_at'] };
async function rest(req, res, url) {
  const claims = verify((req.headers.authorization || '').replace(/^Bearer /, ''));
  if (!claims || req.headers.apikey !== ANON) return err(res, 401, 'PGRST301', 'JWT invalid');
  const role = claims.role === 'authenticated' ? 'authenticated' : 'anon', name = url.pathname.slice('/rest/v1/'.length);
  const c = await pool.connect();
  try {
    await c.query('begin'); await c.query(`set local role ${role}`); await c.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(claims)]);
    let r;
    if (name === 'rpc/delete_my_account' && req.method === 'POST') { await c.query('select public.delete_my_account()'); await c.query('commit'); return send(res, 204, null); }
    const cols = TABLES[name]; if (!cols) throw Object.assign(new Error('unknown table'), { code: '42P01' });
    const where = [], vals = [];
    for (const [k, v] of url.searchParams) { if (k === 'select') continue; if (!cols.includes(k) || !v.startsWith('eq.')) throw Object.assign(new Error('bad filter'), { code: 'PGRST100' }); vals.push(v.slice(3)); where.push(`${k} = $${vals.length}`); }
    const w = where.length ? ' where ' + where.join(' and ') : '';
    if (req.method === 'GET') r = await c.query(`select * from public.${name}${w}`, vals);
    else {
      const body = await readBody(req); if (!body || Array.isArray(body) || typeof body !== 'object') throw Object.assign(new Error('bad body'), { code: 'PGRST102' });
      const keys = Object.keys(body).filter(k => cols.includes(k)); if (!keys.length) throw Object.assign(new Error('empty body'), { code: 'PGRST102' });
      const bv = keys.map(k => body[k]);
      if (req.method === 'POST') r = await c.query(`insert into public.${name} (${keys}) values (${keys.map((_, i) => '$' + (i + 1))}) returning *`, bv);
      else if (req.method === 'PATCH') r = await c.query(`update public.${name} set ${keys.map((k, i) => `${k} = $${i + 1}`)}${w.replace(/\$(\d+)/g, (_, n) => '$' + (+n + keys.length))} returning *`, [...bv, ...vals]);
      else throw Object.assign(new Error('method'), { code: 'PGRST105' });
    }
    await c.query('commit');
    return send(res, req.method === 'POST' ? 201 : 200, r.rows);
  } catch (e) {
    await c.query('rollback').catch(() => {});
    return send(res, e.code === '42501' ? 403 : e.code === '23505' ? 409 : 400, { code: e.code, message: e.code === '42501' ? 'permission denied' : 'request failed' });
  } finally { c.release(); }
}

http.createServer(async (req, res) => {
  const origin = `http://localhost:${PORT}`, url = new URL(req.url, origin);
  try {
    if (url.pathname.startsWith('/auth/v1/')) return await auth(req, res, url, origin);
    if (url.pathname.startsWith('/rest/v1/')) return await rest(req, res, url);
    if (url.pathname === '/__dev/mail') return send(res, 200, outbox.filter(m => m.to === url.searchParams.get('to')).slice(-1)[0] || {});
    if (url.pathname === '/js/config.js') { res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' });
      return res.end(`// Served by tools/dev-backend/server.js (development only)\nwindow.PF_CONFIG = ${JSON.stringify({ backend: { url: origin, anonKey: ANON }, signup: 'dev' })};\n`); }
    const f = path.join(ROOT, path.normalize(decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname)));
    if (!f.startsWith(ROOT + path.sep) || /[\\/]\.|[\\/](tools|supabase|docs)[\\/]/.test(f.slice(ROOT.length)) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  } catch (e) { console.error(e); if (!res.headersSent) err(res, 500, 'server_error', 'Server error'); }
}).listen(PORT, '127.0.0.1', () => console.log(`PolyFive dev backend on http://localhost:${PORT} (synthetic accounts only)`));
