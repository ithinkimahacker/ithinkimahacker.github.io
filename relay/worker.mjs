// A small relay for the two leak services that do not let a web page ask them directly
// (LeakCheck and Hudson Rock). It passes one question on, takes anything private out of the answer,
// and keeps nothing: no log, no cache, no database.
//
// It runs as a Cloudflare Worker (see wrangler.jsonc). tools/serve.mjs runs the same code on your own computer.

/** Only pages on these sites may use the relay. */
const SITES = ['https://ithinkimahacker.github.io', 'https://sircreativezhlm.github.io'];
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const NAME = /^[A-Za-z0-9._-]{3,40}$/;
const PHONE = /^\d{7,15}$/;

const reply = (data, status, origin) => new Response(JSON.stringify(data), {
  status,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    'access-control-allow-origin': origin,
    vary: 'origin'
  }
});

async function upstream(url) {
  const r = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000), redirect: 'error' });
  let data = null;
  try { data = await r.json(); } catch { /* not JSON */ }
  return { status: r.status, data };
}

/** LeakCheck: which leaks hold this email, username or phone number. Never the leaked rows themselves. */
async function leaks(q) {
  const { status, data } = await upstream(`https://leakcheck.io/api/public?check=${encodeURIComponent(q)}`);
  if (status === 429) return [{ error: 'busy' }, 429];
  if (!data || status >= 500) return [{ error: 'no answer' }, 502];
  if (!data.success) return /not found/i.test(data.error || '') ? [{ found: 0, fields: [], sources: [] }, 200] : [{ error: /limit/i.test(data.error || '') ? 'busy' : 'no answer' }, /limit/i.test(data.error || '') ? 429 : 502];
  return [{
    found: Number(data.found) || 0,
    fields: (data.fields || []).filter(f => typeof f === 'string').slice(0, 40),
    sources: (data.sources || []).filter(s => s && typeof s.name === 'string').slice(0, 500).map(s => ({ name: s.name.slice(0, 80), date: typeof s.date === 'string' ? s.date.slice(0, 10) : '' }))
  }, 200];
}

/** Hudson Rock: was this login on a computer that had password-stealing malware. Passwords, logins, IP and computer name are dropped here. */
async function stealers(kind, value) {
  const { status, data } = await upstream(`https://cavalier.hudsonrock.com/api/json/v2/osint-tools/search-by-${kind}?${kind}=${encodeURIComponent(value)}`);
  if (status === 429) return [{ error: 'busy' }, 429];
  if (status === 400) return [{ count: 0, computers: [] }, 200];   // an address it will not look up, like example.com
  if (!data || status !== 200) return [{ error: 'no answer' }, 502];
  const list = Array.isArray(data.stealers) ? data.stealers : [];
  return [{
    count: list.length,
    computers: list.slice(0, 50).map(s => ({
      date: typeof s.date_compromised === 'string' ? s.date_compromised.slice(0, 10) : '',
      os: typeof s.operating_system === 'string' && !/not found/i.test(s.operating_system) ? s.operating_system.slice(0, 60) : '',
      antivirus: (Array.isArray(s.antiviruses) ? s.antiviruses : [s.antiviruses]).filter(a => typeof a === 'string' && a && !/not found/i.test(a)).map(a => a.slice(0, 40)).slice(0, 5),
      family: typeof s.stealer_family === 'string' ? s.stealer_family.slice(0, 40) : ''
    }))
  }, 200];
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url), origin = request.headers.get('origin') || '';
    if (!SITES.includes(origin) && !LOCAL.test(origin)) return new Response('This relay only answers its own site.', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET', 'access-control-max-age': '86400', vary: 'origin' } });
    if (request.method !== 'GET') return reply({ error: 'method' }, 405, origin);

    // A few questions a minute for each visitor, so nobody can use this to look up lists of people.
    if (env.LIMIT) {
      const { success } = await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'unknown' });
      if (!success) return reply({ error: 'busy' }, 429, origin);
    }

    try {
      const page = url.pathname.replace(/\/+$/, '');
      if (page.endsWith('/leaks')) {
        const q = (url.searchParams.get('q') || '').trim();
        if (!EMAIL.test(q) && !NAME.test(q) && !PHONE.test(q)) return reply({ error: 'input' }, 400, origin);
        return reply(...await leaks(q), origin);
      }
      if (page.endsWith('/stealers')) {
        const email = (url.searchParams.get('email') || '').trim(), username = (url.searchParams.get('username') || '').trim();
        if (email ? !EMAIL.test(email) : !NAME.test(username)) return reply({ error: 'input' }, 400, origin);
        return reply(...await stealers(email ? 'email' : 'username', email || username), origin);
      }
      return reply({ error: 'not found' }, 404, origin);
    } catch {
      return reply({ error: 'no answer' }, 502, origin);
    }
  }
};
