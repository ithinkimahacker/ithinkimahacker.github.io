// Writes data/sensitive.js: the leaks this site counts but never names.
// A leak check tells anyone who types your address which sites you used. For adult, dating and other private
// sites that alone can hurt someone, so those names stay hidden. Have I Been Pwned works the same way.
//   node tools/sensitive.mjs
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve(import.meta.dirname, '..', 'data', 'sensitive.js');
const get = async url => { const r = await fetch(url, { headers: { accept: 'application/json' } }); if (!r.ok) throw new Error(`${url} answered ${r.status}`); return r.json(); };

// Must stay the same as key() in the file this writes.
const key = s => String(s).toLowerCase().replace(/-\d{4}$/, '').replace(/\.(com|net|org|io|co|app|me|ru|tv|gg|fr|de|uk|us|info|biz|xyz)$/, '').replace(/[^a-z0-9]/g, '');
// A long name also hides a leak that only holds it, like "brazzersforum". These are too plain a word for that.
const PLAIN = new Set(['seekingarrangement']);

const [xon, hibp] = await Promise.all([get('https://api.xposedornot.com/v1/breaches'), get('https://haveibeenpwned.com/api/v3/breaches')]);
const names = new Set();
for (const b of xon.exposedBreaches || xon.ExposedBreaches || []) if (b.sensitive) [b.breachID, b.domain].filter(Boolean).forEach(n => names.add(key(n)));
for (const b of hibp) if (b.IsSensitive) [b.Name, b.Title, b.Domain].filter(Boolean).forEach(n => names.add(key(n)));
// Dating and adult sites that neither list marks. Short names are matched whole, so "match" does not hide "Matchbox".
for (const n of ['pof', 'plentyoffish', 'match', 'fling', 'tagged', 'hinge', 'bumble', 'tinder', 'badoo', 'zoosk', 'mate1', 'skout', 'meetme', 'eharmony', 'coffeemeetsbagel', '3fun', 'luscious', 'fetlife', 'grindr', 'okcupid', 'jdate', 'seeking', 'seekingarrangement', 'cam4', 'chaturbate', 'stripchat', 'livejasmin', 'myfreecams', 'brazzers', 'xhamster', 'xvideos', 'redtube', 'loveplanet', 'freeones', 'bongacams', 'mingle', 'christianmingle', 'mindgeek', 'manhunt', 'adam4adam', 'scruff', 'feeld', 'happn', 'lovoo', 'mamba', 'jaumo', 'camsoda', 'spankbang', 'motherless', 'literotica', 'imlive']) names.add(n);
names.delete('');
if (names.size < 80) throw new Error(`Only ${names.size} names came back. The lists may have changed shape.`);

fs.writeFileSync(out, `// Made by tools/sensitive.mjs on ${new Date().toISOString().slice(0, 10)}. Do not edit by hand.
// Leaks from these sites are counted but never named: knowing that someone used one of them can hurt that person.
// The names come from the "sensitive" marks of Have I Been Pwned and XposedOrNot, plus a short list of dating and adult sites.
const NAMES = new Set(${JSON.stringify([...names].sort())});

// Leaks that are on no list are caught by a word in the name.
const WORDS = /porn|xxx|hentai|nsfw|erotic|escort|fetish|bdsm|swinger|hookup|adult|nude|camgirl|sex|dating|singles|flirt|cupid|gay(?!lord)|lesbian|lgbt|transgender|kink(?!o)|milf(?!or)|onlyfans|fansly|rehab|abortion|suicid|mentalhealth/;

const squash = s => s.replace(/[^a-z0-9]/g, '');
const key = s => squash(String(s).toLowerCase().replace(/-\\d{4}$/, '').replace(/\\.(com|net|org|io|co|app|me|ru|tv|gg|fr|de|uk|us|info|biz|xyz)$/, ''));
// Long names are also found inside a longer one, like "brazzersforum".
const LONG = ${JSON.stringify([...names].filter(n => n.length >= 8 && /[a-z]{6}/.test(n) && !PLAIN.has(n)).sort())};

export function isSensitive(name) {
  const whole = String(name).toLowerCase().trim();
  if (!whole) return false;
  // One site comes in many shapes: "Zoosk (2020)", "forums.zoosk.com", "Zoosk 2".
  const bare = whole.replace(/\\s*[(\\[][^)\\]]*[)\\]]\\s*$/, '') || whole;
  const shapes = [key(whole), key(bare), key(bare.replace(/[\\s._-]*\\d{1,4}$/, '')), ...bare.split('.').map(squash)].filter(Boolean);
  if (shapes.some(k => NAMES.has(k))) return true;
  const k = key(bare);
  // Essex, Sussex and Middlesex are places.
  return LONG.some(n => k.includes(n)) || WORDS.test(k.replace(/(es|us|dle)sex/g, ''));
}
`);
console.log(`data/sensitive.js: ${names.size} names.`);
