// A small relay for the two leak services that do not let a web page ask them directly
// (LeakCheck and Hudson Rock). It passes one question on, takes anything private out of the answer,
// and writes nothing down: no log, no cache, no database. It only counts, in memory and for one minute,
// how often each visitor asked.
//
// It runs as a Cloudflare Worker (see wrangler.jsonc). tools/serve.mjs runs the same code on your own computer.
import { isSensitive } from '../data/sensitive.js';

/** Only pages on these sites may use the relay. */
const SITES = ['https://ithinkimahacker.github.io'];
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
  // Cloudflare has no redirect: 'error'. With 'manual' a redirect comes back as it is and is treated as no answer.
  const r = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000), redirect: 'manual' });
  let data = null;
  try { data = await r.json(); } catch { /* not JSON */ }
  return { status: r.status, data };
}

/** LeakCheck: which leaks hold this email, username or phone number. Never the leaked rows themselves. */
async function leaks(q) {
  const { status, data } = await upstream(`https://leakcheck.io/api/public?check=${encodeURIComponent(q)}`);
  if (status === 429) return [{ error: 'busy' }, 429];
  if (!data || status >= 500) return [{ error: 'no answer' }, 502];
  if (!data.success) return /not found/i.test(data.error || '') ? [{ found: 0, fields: [], sources: [], hidden: 0 }, 200] : [{ error: /limit/i.test(data.error || '') ? 'busy' : 'no answer' }, /limit/i.test(data.error || '') ? 429 : 502];
  // Leaks from adult, dating and other private sites are only counted. Their names never leave the relay.
  const all = (data.sources || []).filter(s => s && typeof s.name === 'string').slice(0, 500), named = all.filter(s => !isSensitive(s.name));
  return [{
    found: Number(data.found) || 0,
    fields: (data.fields || []).filter(f => typeof f === 'string').slice(0, 40),
    sources: named.map(s => ({ name: s.name.slice(0, 80), date: typeof s.date === 'string' ? s.date.slice(0, 10) : '' })),
    hidden: all.length - named.length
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
      // The system name sometimes comes without its first word: "10 (10.0.19045)" is Windows 10.
      os: typeof s.operating_system === 'string' && !/not found/i.test(s.operating_system) ? s.operating_system.replace(/^(?=(7|8|8\.1|10|11) ?\()/, 'Windows ').slice(0, 60) : '',
      antivirus: (Array.isArray(s.antiviruses) ? s.antiviruses : [s.antiviruses]).filter(a => typeof a === 'string' && a && !/not found/i.test(a)).map(a => a.slice(0, 40)).slice(0, 5)
    }))
  }, 200];
}

/** When each visitor last asked, kept in memory for a minute and never written anywhere. */
const asked = new Map();
const PER_MINUTE = 20;
function tooFast(visitor, now = Date.now()) {
  // Forget visitors whose minute is over. If the list is still huge after that, start again.
  if (asked.size > 5000) { for (const [who, times] of asked) if (now - times[times.length - 1] >= 60000) asked.delete(who); if (asked.size > 5000) asked.clear(); }
  const times = (asked.get(visitor) || []).filter(t => now - t < 60000);
  if (times.length >= PER_MINUTE) { asked.set(visitor, times); return true; }
  times.push(now);
  asked.set(visitor, times);
  return false;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url), origin = request.headers.get('origin') || '';
    // A page on your own computer may ask only the copy that tools/serve.mjs runs, never the public relay.
    if (!SITES.includes(origin) && !(env.LOCAL && LOCAL.test(origin))) return new Response('This relay only answers its own site.', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET', 'access-control-max-age': '86400', vary: 'origin' } });
    if (request.method !== 'GET') return reply({ error: 'method' }, 405, origin);

    // A few questions a minute for each visitor, so nobody can use this to look up lists of people.
    // Cloudflare's own counter is loose and lets short bursts through, so each running copy also counts by itself.
    // One home or phone often has a whole block of IPv6 addresses, so those are counted by their first half.
    const ip = request.headers.get('cf-connecting-ip') || 'unknown', visitor = ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip;
    if (tooFast(visitor)) return reply({ error: 'busy' }, 429, origin);
    if (env.LIMIT) {
      const { success } = await env.LIMIT.limit({ key: visitor });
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
