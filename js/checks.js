// The four checks. Each says what to type, tidies it (clean), and fills the answer (run).
// run returns true when the answer is complete, so it can be shown again without asking twice.
import { RELAY } from './config.js';
import { esc, link, notice, facts, group, row, linkRow, more, names, thinking, plural, count, about, when, ask } from './ui.js';
import { SITES, MANUAL } from './sites.js';

const enc = encodeURIComponent;
const settle = p => Promise.resolve(p).then(value => ({ value }), error => ({ error }));

/** Leaks from adult, dating and other private sites are counted but never named. The list loads when first needed. */
let hide;
const sensitive = () => hide ||= import('../data/sensitive.js').then(m => m.isSensitive).catch(error => { hide = null; throw error; });

async function relay(path) {
  const r = await ask(RELAY + path, { timeout: 25000 });
  if (r.status === 429) throw new Error('busy');
  if (!r.ok) throw new Error('no answer');
  return r.json();
}

function problem(error, who = 'The leak service') {
  if (error?.message === 'busy') return `${who} is busy. Wait a minute, then try again.`;
  if (error?.name === 'AbortError') return 'That took too long, so it was stopped. Try again.';
  return `${who} did not answer. Check your connection and try again.`;
}

/* ---------- Leaks ---------- */

const HIBP = 'https://haveibeenpwned.com/';
const SOURCES = { xon: ['XposedOrNot', 'https://xposedornot.com/'], lc: ['LeakCheck', 'https://leakcheck.io/'], hr: ['Hudson Rock', 'https://www.hudsonrock.com/free-tools'] };
const sourceLine = keys => `<p class="group-note">Checked with ${keys.map(k => link(SOURCES[k][1], SOURCES[k][0])).join(', ').replace(/, ([^,]*)$/, ' and $1')}. ${link(HIBP, 'Have I Been Pwned')} may know about others.</p>`;

/** "MyFitnessPal", "myfitnesspal.com" and "MyFitnessPal-2018" are the same leak. */
const same = name => String(name).toLowerCase().replace(/-\d{4}$/, '').replace(/\.(com|net|org|io|co|app|me|ru|tv|gg|fr|de|uk|us|info|biz|xyz)$/g, '').replace(/[^a-z0-9]/g, '');
const sortKey = d => /^\d{4}/.test(d || '') ? String(d).padEnd(7, '-00') : '';
const lower = d => d.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase());

async function xposed(email) {
  const r = await ask(`https://api.xposedornot.com/v1/breach-analytics?email=${enc(email)}`, { timeout: 20000 });
  if (r.status === 429) throw new Error('busy');
  if (r.status === 404) return [];
  if (!r.ok) throw new Error('no answer');
  const d = await r.json();
  return (d.ExposedBreaches?.breaches_details || []).map(b => ({
    name: String(b.breach).replace(/-(\d{4})$/, ''), also: b.domain, date: b.xposed_date, records: b.xposed_records,
    data: String(b.xposed_data || '').split(';').map(x => x.trim()).filter(Boolean), risk: b.password_risk
  }));
}

/** One list from both services, newest first. Private sites are taken out and counted.
    The relay has already taken them out of its own list and says how many: relayHidden.
    The two services may hide the same leak, so the larger count is used and not the sum. */
function mergeLeaks(detailed, plain, isSensitive, relayHidden = 0) {
  const have = new Set(detailed.flatMap(x => [same(x.name), same(x.also || x.name)]));
  const all = [...detailed, ...plain.filter(s => !have.has(same(s.name))).map(s => ({ name: s.name, date: s.date, data: [] }))];
  const shown = all.filter(x => !isSensitive(x.name) && !isSensitive(x.also || ''));
  shown.sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));
  return { shown, hidden: Math.max(all.length - shown.length, relayHidden) };
}

function leakRow(x) {
  const line = [when(x.date), x.records ? `${about(x.records)} records` : ''].filter(Boolean).join(' · ');
  const what = x.data.length ? `Leaked: ${x.data.map(lower).join(', ')}` : '';
  return row(esc(x.name), [line, what].filter(Boolean).map(esc).join('<br>'), x.data.some(d => /^passwords?$/i.test(d)) ? '<span class="tag orange">Passwords</span>' : '');
}
function leakList(shown) {
  const first = shown.slice(0, 20), rest = shown.slice(20);
  return (first.length ? group(first.map(leakRow)) : '') + (rest.length ? more(`Show ${count(rest.length)} more`, group(rest.map(leakRow))) : '');
}
/** found is every leak, hidden is how many of them are not named. */
const hiddenLine = (hidden, found) => !hidden ? ''
  : hidden === found ? (found === 1 ? ' It is from an adult, dating or other private site, so it is not named here.' : ' They are all from adult, dating or other private sites, so they are not named here.')
  : ` ${count(hidden)} of them ${hidden === 1 ? 'is' : 'are'} from adult, dating or other private sites, so ${hidden === 1 ? 'it is' : 'they are'} counted but not named.`;

const FIELDS = {
  password: 'passwords', email: 'email addresses', username: 'usernames', profile_name: 'usernames', name: 'names', first_name: 'names', last_name: 'names', middle_name: 'names',
  dob: 'dates of birth', address: 'home addresses', city: 'cities', state: 'states', zip: 'postcodes', country: 'countries', phone: 'phone numbers',
  ip: 'IP addresses', ip1: 'IP addresses', ip2: 'IP addresses', gender: 'gender', ssn: 'social security numbers', company_name: 'employers'
};
/** What LeakCheck knows about a phone number or username: which leaks, and what else was in them. */
function leakCheckBlock(res, isSensitive, { thing, owner }) {
  if (res.error) return notice('error', esc(problem(res.error, 'LeakCheck')));
  const { shown, hidden } = mergeLeaks([], res.value.sources || [], isSensitive, res.value.hidden), found = shown.length + hidden;
  if (!found && !res.value.found) return notice('ok', `<b>Not found in any leak we can see.</b>New leaks appear all the time, so check again now and then.`);
  const came = [...new Set((res.value.fields || []).map(f => FIELDS[f]).filter(f => f && f !== `${thing}s` && f !== `phone ${thing}s`))];
  return notice('warn', `<b>${found ? `Found in ${plural(found, 'leak')}.` : `Found ${plural(res.value.found, 'time')} in leaks that have no name.`}</b>${esc(owner)}${hiddenLine(hidden, found)}`)
    + leakList(shown)
    + (came.length ? `<p class="group-note">Across these leaks, this ${thing} came with: ${esc(came.join(', '))}.</p>` : '');
}

function stealerBlock(res, thing) {
  if (res.error) return notice('', esc(problem(res.error, 'Hudson Rock')));
  const list = res.value.computers || [];
  if (!list.length) return '<p class="look-lead">Not found in logs from computers that had password-stealing malware.</p>';
  const line = c => row(c.date ? `Infected on ${esc(when(c.date))}` : 'Infected, date not known', [c.os, c.antivirus?.length ? `Antivirus: ${c.antivirus.join(', ')}` : ''].filter(Boolean).map(esc).join(' · '));
  const first = list.slice(0, 10), rest = list.slice(10);
  return notice('error', `<b>${plural(Math.max(list.length, Number(res.value.count) || 0), 'infected computer')} had logins for this ${thing}.</b>The malware copied every password saved in that browser. Change them all, from a device you trust.`)
    + group(first.map(line)) + (rest.length ? more(`Show ${count(rest.length)} more`, group(rest.map(line))) : '');
}

/* ---------- Email ---------- */

const email = {
  id: 'email', title: 'Email', icon: 'at', desc: 'See if an email address is in a known data leak.',
  label: 'Email address', placeholder: 'name@example.com', attrs: 'type="email" inputmode="email" autocomplete="off"', blank: 'Type an email address.',
  note: RELAY
    ? 'The address goes to XposedOrNot, LeakCheck and Hudson Rock to be looked up. This site keeps nothing.'
    : 'The address goes from your browser straight to XposedOrNot. This site has no server and keeps nothing.',
  clean(text) {
    const q = text.toLowerCase();
    return /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(q) ? { query: q, shown: q } : { message: 'That does not look like an email address. It needs an @ and a dot, like name@example.com.' };
  },
  async run(q, out, alive) {
    out.innerHTML = thinking('Looking it up');
    const [xon, lc, hr, isSensitive] = await Promise.all([settle(xposed(q)), settle(RELAY && relay(`/leaks?q=${enc(q)}`)), settle(RELAY && relay(`/stealers?email=${enc(q)}`)), sensitive()]);
    if (!alive()) return false;
    if (xon.error && (!RELAY || lc.error)) { out.innerHTML = notice('error', esc(problem(xon.error))); return false; }
    const { shown, hidden } = mergeLeaks(xon.value || [], lc.value?.sources || [], isSensitive, lc.value?.hidden), found = shown.length + hidden;
    const easy = shown.filter(x => ['plaintext', 'easytocrack'].includes(x.risk)).length;
    const missing = [xon.error && 'XposedOrNot', lc.error && 'LeakCheck'].filter(Boolean);
    out.innerHTML = (found
      ? notice('warn', `<b>Found in ${plural(found, 'leak')}.</b>Change the password on ${found === 1 ? 'that site' : 'these sites'}, and anywhere else you used the same one.${!easy ? '' : found === 1 ? ' Its passwords were easy to read.' : ` In ${easy} of them the passwords were easy to read.`}${hiddenLine(hidden, found)}`)
      : notice('ok', '<b>Not found in any leak we can see.</b>New leaks appear all the time, so check again now and then.'))
      + (missing.length ? notice('', `${esc(missing.join(' and '))} did not answer, so this list may be short.`) : '')
      + leakList(shown)
      + (RELAY ? `<h3>Password-stealing malware</h3>${stealerBlock(hr, 'address')}` : '')
      + sourceLine(RELAY ? ['xon', 'lc', 'hr'] : ['xon']);
    return !missing.length && !hr.error;
  }
};

/* ---------- Phone number ---------- */

let phoneLib;
const loadPhone = () => phoneLib ||= new Promise((done, fail) => {
  const s = document.createElement('script');
  s.src = 'vendor/libphonenumber-max.js';
  s.onload = () => done(window.libphonenumber);
  s.onerror = () => { phoneLib = null; s.remove(); fail(new Error('load')); };
  document.head.append(s);
});
const LINE = {
  MOBILE: 'Mobile', FIXED_LINE: 'Landline', FIXED_LINE_OR_MOBILE: 'Landline or mobile', TOLL_FREE: 'Free to call', PREMIUM_RATE: 'Premium rate, costs extra to call',
  VOIP: 'Internet phone (VoIP)', SHARED_COST: 'Shared cost', PERSONAL_NUMBER: 'Personal number', PAGER: 'Pager', UAN: 'Company number', VOICEMAIL: 'Voicemail'
};
/** Codes for free, satellite and other world-wide numbers. */
const WORLD = ['800', '808', '870', '878', '881', '882', '883', '888', '979'];
const phone = {
  id: 'phone', title: 'Phone number', icon: 'phone', desc: 'See if a phone number is in a known data leak, and what the number itself gives away.',
  label: 'Phone number', placeholder: '+65 8123 4567', attrs: 'type="tel" inputmode="tel" autocomplete="off"', blank: 'Type a phone number with its country code, like +65 8123 4567.',
  note: RELAY
    ? 'The number goes to LeakCheck to be looked up. This site keeps nothing. The country and type are worked out in your browser.'
    : 'The country and type are worked out in your browser. Nothing is sent anywhere until you open one of the links.',
  async clean(text) {
    const lib = await loadPhone();
    const home = (navigator.language.match(/-([A-Za-z]{2})\b/) || [])[1]?.toUpperCase();
    // 00 in front of a country code means the same as +.
    text = text.trim().replace(/^00(?=[1-9])/, '+');
    const n = lib.parsePhoneNumberFromString(text, text.startsWith('+') ? undefined : home);
    if (!n || !n.isPossible()) return { message: 'That is not a whole phone number. Type it with the country code, like +65 8123 4567.' };
    return { query: n.number, shown: n.formatInternational(), number: n };
  },
  async run(q, out, alive, { number: n }) {
    const digits = q.slice(1), place = n.country ? new Intl.DisplayNames(['en'], { type: 'region' }).of(n.country) : '';
    const info = `<h3>About this number</h3>${facts([
      ['Country', place ? esc(place) : `<span class="muted">${WORLD.includes(String(n.countryCallingCode)) ? 'Not tied to one country' : 'Shared by several countries'} (+${esc(n.countryCallingCode)})</span>`],
      LINE[n.getType()] && ['Type', LINE[n.getType()]],
      ['Written inside the country', esc(n.formatNational())],
      !n.isValid() && ['Looks real', 'No. It has the right length, but that country does not use numbers that start like this.']
    ])}`;
    const elsewhere = `<h3>Check it elsewhere</h3>${group([
      !RELAY && linkRow('https://leakcheck.io/', 'LeakCheck', 'Searches billions of leaked records by phone number.'),
      linkRow(`https://wa.me/${digits}`, 'WhatsApp', 'Opens a chat. If the number is on WhatsApp you see its name and photo.'),
      linkRow(`https://t.me/+${digits}`, 'Telegram', 'Shows the account, if its owner lets people find it by number.'),
      n.country && linkRow(`https://www.truecaller.com/search/${n.country.toLowerCase()}/${n.nationalNumber}`, 'Truecaller', 'The name other people saved this number under. Needs a sign-in.'),
      linkRow(`https://sync.me/search/?number=${digits}`, 'Sync.me', 'Caller name and spam reports.'),
      linkRow(`https://www.google.com/search?q=${enc(`"${n.formatInternational()}" OR "${n.formatNational()}" OR "${digits}"`)}`, 'Google', 'Web pages that mention this number.')
    ].filter(Boolean))}`;
    if (!RELAY) { out.innerHTML = info + elsewhere; return true; }
    out.innerHTML = thinking('Looking for it in leaks') + info + elsewhere;
    const [lc, isSensitive] = await Promise.all([settle(relay(`/leaks?q=${digits}`)), sensitive()]);
    if (!alive()) return false;
    out.innerHTML = leakCheckBlock(lc, isSensitive, { thing: 'number', owner: 'Expect more spam calls and fake messages. Be careful with texts that ask you to log in or pay.' })
      + (lc.error ? '' : `<p class="group-note">Checked with ${link(SOURCES.lc[1], 'LeakCheck')}.</p>`) + info + elsewhere;
    return !lc.error;
  }
};

/* ---------- Username ---------- */

const username = {
  id: 'username', title: 'Username', icon: 'user-circle', desc: `See where a username has an account, on ${SITES.length} sites at once, and whether it is in a known data leak.`,
  label: 'Username', placeholder: 'name_123', attrs: 'type="text" autocomplete="off"', blank: 'Type a username.',
  note: RELAY
    ? `Your browser asks ${SITES.length} sites if the name exists, a few of them through a public lookup service. The name also goes to LeakCheck and Hudson Rock. This site keeps nothing.`
    : `Your browser asks ${SITES.length} sites if the name exists, a few of them through a public lookup service. This site has no server and keeps nothing.`,
  clean(text) {
    const u = text.replace(/^@/, '');
    return /^[A-Za-z0-9._-]{2,40}$/.test(u) ? { query: u, shown: u } : { message: 'A username here is 2 to 40 letters, numbers, dots, dashes or underscores, with no spaces.' };
  },
  async run(u, out, alive) {
    out.innerHTML = `<div data-part="accounts"></div><div data-part="leaks">${RELAY ? thinking('Looking for it in leaks') : ''}</div>`;
    const [accounts, leaks] = out.children, state = new Map();
    const draw = () => {
      if (!alive()) return;
      const found = SITES.filter(s => state.get(s) === true), gone = SITES.filter(s => state.get(s) === false), silent = SITES.filter(s => state.get(s) === null), left = SITES.length - state.size;
      const asked = found.length + gone.length;
      // The count changes 47 times. A screen reader should only hear the end.
      left ? accounts.setAttribute('aria-busy', 'true') : accounts.removeAttribute('aria-busy');
      accounts.innerHTML = `<h3>Accounts</h3>`
        + (left ? thinking(`Asked ${state.size} of ${SITES.length} sites`) : `<p class="look-lead">${found.length ? `Found on ${found.length} of the ${asked} sites that answered.` : asked ? `No account with this name on the ${asked} sites that answered.` : 'No site answered. Check your connection and try again in a minute.'}</p>`)
        + (found.length ? group(found.map(s => linkRow(s.page(u), s.name, s.page(u).replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')))) : '')
        + (left ? '' : (gone.length ? more(`Not found on ${plural(gone.length, 'site')}`, names(gone.map(s => esc(s.name)))) : '')
          + (silent.length ? more(`${plural(silent.length, 'site')} gave no clear answer`, names(silent.map(s => link(s.page(u), s.name)))) : '')
          + `<h3>Open these yourself</h3><p class="look-lead">These sites do not answer a web page, so open each one and look.</p>${names(MANUAL.map(s => link(s.page(u), s.name)))}`);
    };
    draw();
    const asking = Promise.all(SITES.map(async s => {
      let answer = null;
      try { answer = s.allowed && !s.allowed.test(u) ? false : await s.test(u); } catch { /* no clear answer */ }
      state.set(s, answer);
      draw();
    }));
    let complete = true;
    const leaking = RELAY && u.length < 3
      ? (leaks.innerHTML = `<h3>Leaks</h3><p class="look-lead">The leak services need a name of 3 characters or more.</p>`)
      : RELAY
      ? Promise.all([settle(relay(`/leaks?q=${enc(u)}`)), settle(relay(`/stealers?username=${enc(u)}`)), sensitive()]).then(([lc, hr, isSensitive]) => {
        if (!alive()) return;
        complete = !lc.error && !hr.error;
        leaks.innerHTML = `<h3>Leaks</h3>${leakCheckBlock(lc, isSensitive, { thing: 'username', owner: 'Different people use the same username on different sites, so some of these may not be yours.' })}`
          + `<h3>Password-stealing malware</h3>${stealerBlock(hr, 'username')}`
          + (lc.error && hr.error ? '' : `<p class="group-note">Checked with ${[!lc.error && link(SOURCES.lc[1], 'LeakCheck'), !hr.error && link(SOURCES.hr[1], 'Hudson Rock')].filter(Boolean).join(' and ')}.</p>`);
      })
      : (leaks.innerHTML = `<h3>Leaks</h3>${group([linkRow('https://leakcheck.io/', 'LeakCheck', 'Searches leaked records by username.'), linkRow(SOURCES.hr[1], 'Hudson Rock', 'Says if password-stealing malware took logins with this username.')])}`);
    await Promise.all([asking, leaking]);
    return alive() && complete;
  }
};

/* ---------- Password ---------- */

const password = {
  id: 'password', title: 'Password', icon: 'password', desc: 'See if a password is in a list of leaked ones, without sending it anywhere.',
  label: 'Password', placeholder: '', attrs: 'type="password" autocomplete="off"', blank: 'Type a password.', secret: true,
  note: 'The password never leaves this page. Only the first 5 characters of a scrambled copy (SHA-1) go to Have I Been Pwned. The match is found in your browser.',
  clean: text => ({ query: text, shown: 'This password' }),
  async run(text, out, alive) {
    out.innerHTML = thinking('Looking it up');
    try {
      const bytes = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
      const hash = [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      const r = await ask(`https://api.pwnedpasswords.com/range/${hash.slice(0, 5)}`, { headers: { 'Add-Padding': 'true' } });
      if (!r.ok) throw new Error('no answer');
      const hit = (await r.text()).split('\n').map(l => l.trim().split(':')).find(([tail]) => tail === hash.slice(5));
      const times = hit ? Number(hit[1]) : 0;
      if (!alive()) return false;
      out.innerHTML = (times
        ? notice('error', `<b>Seen ${plural(times, 'time')} in leaks.</b>People who break into accounts try leaked passwords first. Stop using this one everywhere.`)
        : notice('ok', '<b>Not in any known leak.</b>That does not make it strong. A long password that you use in only one place is what counts.'))
        + `<p class="group-note">Checked with ${link('https://haveibeenpwned.com/Passwords', 'Pwned Passwords')} by Have I Been Pwned.</p>`;
    } catch (error) {
      if (alive()) out.innerHTML = notice('error', esc(problem(error, 'Have I Been Pwned')));
    }
    return false;
  }
};

export const CHECKS = [email, phone, username, password];
