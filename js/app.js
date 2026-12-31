// One screen: checks and tool lists on the left, the one you picked on the right. A phone shows one at a time.
// The address after # says what is open, so every check and list has its own link and the back button works.
import { GROUPS } from '../data/index.js';
import { CHECKS } from './checks.js';
import { REPO, CHECKED } from './config.js';
import { esc, icon, notice, empty, copyText } from './ui.js';

const $ = id => document.getElementById(id);
const look = $('look'), list = $('look-list'), pane = $('look-pane'), search = $('look-search');
const phoneSized = matchMedia('(max-width:820px)'), touch = matchMedia('(pointer:coarse)');

/* ---------- The tool list ---------- */

const FLAGS = {
  a: ['Needs account', 'You need to sign up. It is free.'], l: ['Free tier', 'Part of it is free. The rest costs money.'], i: ['Install', 'A program you run on your own computer.'],
  US: ['US'], UK: ['UK'], EU: ['Europe'], SG: ['Singapore'], CA: ['Canada'], RU: ['Russia'], CN: ['China'], KR: ['Korea'], DE: ['Germany']
};
const CATS = GROUPS.flatMap(g => g.items);
const TOOLS = CATS.flatMap(cat => cat.sections.flatMap(section => section.tools.map(([name, url, desc, flags = '']) => {
  const f = flags.split(' ').filter(Boolean);
  return { name, url, desc, cat, section, pick: f.includes('p'), tags: f.filter(x => x !== 'p').map(x => FLAGS[x]).filter(Boolean), words: `${name} ${desc} ${cat.title} ${section.title || ''}`.toLowerCase() };
})));
CATS.forEach(cat => { cat.tools = TOOLS.filter(t => t.cat === cat); });

const PICKS = { id: 'feels-illegal', title: 'Feels illegal', icon: 'detective', desc: `The ${TOOLS.filter(t => t.pick).length} that make people ask “is this allowed?” It is. All of it is public.`, picks: true };
const MENU = [
  { title: 'Check yourself', items: CHECKS },
  { title: 'Start here', items: [PICKS] },
  ...GROUPS
];
const ITEMS = new Map(MENU.flatMap(g => g.items).map(x => [x.id, x]));

const toolRow = (t, where = '') => `<a class="row tool" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer"><span class="row-main"><b>${esc(t.name)}${t.tags.map(([label, tip = '']) => `<span class="tag"${tip ? ` title="${esc(tip)}"` : ''}>${label}</span>`).join('')}</b><small>${esc(t.desc)}</small></span>${where ? `<span class="where">${esc(where)}</span>` : ''}${icon('arrow-up-right')}</a>`;
const toolGroup = (tools, where) => `<div class="group">${tools.map(t => toolRow(t, where ? t.cat.title : '')).join('')}</div>`;
const back = () => `<a class="back" href="#">${icon('caret-left')}All tools</a>`;

list.innerHTML = MENU.map(g => `<h2 class="group-title">${esc(g.title)}</h2><div class="group">${g.items.map(x =>
  `<a class="row" href="#${x.id}" data-id="${x.id}"><span class="row-icon">${icon(x.icon)}</span><span class="row-main"><b>${esc(x.title)}</b><small>${esc(x.desc)}</small></span>${icon('caret-right')}</a>`).join('')}</div>`).join('');
search.placeholder = `Search ${TOOLS.length} tools`;
$('foot-checked').textContent = CHECKED;
document.querySelectorAll('[data-repo]').forEach(a => { a.href = REPO + a.dataset.repo; });

/* ---------- Showing one thing ---------- */

function showCategory(cat) {
  pane.innerHTML = `${back()}<h2 tabindex="-1">${esc(cat.title)}</h2><p>${esc(cat.desc)}</p>`
    + cat.sections.map(s => `${s.title ? `<h3 class="group-title">${esc(s.title)}</h3>` : ''}${toolGroup(cat.tools.filter(t => t.section === s))}`).join('');
}
function showPicks() {
  pane.innerHTML = `${back()}<h2 tabindex="-1">${esc(PICKS.title)}</h2><p>${esc(PICKS.desc)}</p>`
    + GROUPS.map(g => [g, TOOLS.filter(t => t.pick && g.items.includes(t.cat))]).filter(([, tools]) => tools.length).map(([g, tools]) => `<h3 class="group-title">${esc(g.title)}</h3>${toolGroup(tools, true)}`).join('');
}

/* ---------- Checks ---------- */

const typed = {}, ran = {}, seen = new Map();
let current = null, runs = 0;

function showCheck(check) {
  const value = check.secret ? '' : typed[check.id] || '';
  pane.innerHTML = `${back()}<h2 tabindex="-1">${esc(check.title)}</h2><p>${esc(check.desc)}</p>
    <form class="field" id="look-form" novalidate>
      <div class="label-row"><label for="look-input">${esc(check.label)}</label>${check.secret ? '<button class="btn quiet small" type="button" id="look-show" aria-pressed="false">Show</button>' : ''}</div>
      <div class="look-line"><input id="look-input" ${check.attrs} autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="${esc(check.placeholder)}" value="${esc(value)}"><button class="btn primary" type="submit">Look up</button></div>
    </form>
    <p class="group-note">${esc(check.note)}</p>
    <div class="look-result" id="look-result" aria-live="polite"></div>`;
  const input = $('look-input');
  $('look-form').addEventListener('submit', e => { e.preventDefault(); runCheck(check, true); });
  if (!check.secret) input.addEventListener('input', () => { typed[check.id] = input.value; });
  $('look-show')?.addEventListener('click', e => {
    const on = input.type === 'password';
    input.type = on ? 'text' : 'password';
    e.currentTarget.textContent = on ? 'Hide' : 'Show';
    e.currentTarget.setAttribute('aria-pressed', on);
  });
  if (value && ran[check.id] === value.trim()) runCheck(check, false);
}

async function runCheck(check, fresh) {
  const input = $('look-input'), host = $('look-result'), text = check.secret ? input.value : input.value.trim();
  const mine = ++runs, alive = () => mine === runs && host.isConnected;
  if (!text) { host.innerHTML = notice('', esc(check.blank)); input.focus(); return; }
  let got;
  try { got = await check.clean(text); } catch { got = { message: 'This check could not load. Check your connection and try again.' }; }
  if (!alive()) return;
  if (got.message) { host.innerHTML = notice('', esc(got.message)); input.focus(); return; }
  if (!check.secret) typed[check.id] = ran[check.id] = text;
  host.innerHTML = `<div class="section-head"><h3>${esc(got.shown)}</h3>${check.secret ? '' : '<button class="btn quiet small" type="button">Copy</button>'}</div><div class="look-out"></div>`;
  const out = host.lastElementChild, key = `${check.id} ${got.query}`;
  host.querySelector('.section-head button')?.addEventListener('click', () => copyText(`${got.shown}\n\n${out.innerText.trim()}`));
  if (!fresh && seen.has(key)) { out.innerHTML = seen.get(key); return; }
  let whole = false;
  try { whole = await check.run(got.query, out, alive, got); }
  catch { if (alive()) out.innerHTML = notice('error', 'Something went wrong. Try again.'); }
  if (whole && alive()) seen.set(key, out.innerHTML);
}

/* ---------- Search ---------- */

function showSearch(text) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  // Best first: the word is in the name, then in the sentence, then only in the name of the list it sits in.
  const score = t => { const n = t.name.toLowerCase(); return n.startsWith(words[0]) ? 0 : n.includes(words[0]) ? 1 : t.desc.toLowerCase().includes(words[0]) ? 2 : 3; };
  const tools = TOOLS.filter(t => words.every(w => t.words.includes(w))).sort((a, b) => score(a) - score(b));
  const checks = CHECKS.filter(c => words.every(w => `${c.title} ${c.desc} leak check`.toLowerCase().includes(w)));
  pane.innerHTML = `<h2 tabindex="-1">Search</h2><p>${tools.length ? `${tools.length === 1 ? '1 tool' : `${tools.length} tools`} for “${esc(text)}”` : `Nothing for “${esc(text)}”`}</p>`
    + (checks.length ? `<div class="group">${checks.map(c => `<a class="row" href="#${c.id}"><span class="row-icon">${icon(c.icon)}</span><span class="row-main"><b>${esc(c.title)} check</b><small>${esc(c.desc)}</small></span>${icon('caret-right')}</a>`).join('')}</div>` : '')
    + (tools.length ? `<div class="group">${tools.map(t => toolRow(t, t.cat.title)).join('')}</div>` : checks.length ? '' : empty('magnifying-glass', 'No tool matches', 'Try one short word, like plane, face or leak.'));
}

/* ---------- What is open ---------- */

let listY = 0, wasOpen = false, shownKey = '';

function route({ moved = false } = {}) {
  const text = search.value.trim(), id = decodeURIComponent(location.hash.slice(1)), picked = ITEMS.get(id), item = picked || CHECKS[0];
  const open = !!picked && !text, key = text ? `? ${text}` : item.id;
  look.classList.toggle('searching', !!text);
  look.classList.toggle('open', open);
  list.querySelectorAll('[data-id]').forEach(a => a.dataset.id === item.id && !text ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = text || !picked ? 'I think I’m a hacker' : `${item.title} · I think I’m a hacker`;
  if (key !== shownKey) {
    shownKey = key;
    runs++;
    current = text ? null : item;
    if (text) showSearch(text);
    else if (item.picks) showPicks();
    else if (item.sections) showCategory(item);
    else showCheck(item);
  }
  if (phoneSized.matches) {
    // A phone swaps the list for the pane. Remember where the list was, and go back there.
    if (open && !wasOpen) { listY = scrollY; scrollTo(0, 0); }
    else if (!open && wasOpen) scrollTo(0, listY);
    else if (open && moved) scrollTo(0, 0);
  } else if (moved) {
    if (pane.getBoundingClientRect().top < 0) pane.scrollIntoView();
    list.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
  }
  wasOpen = open;
  if (moved && !text) {
    if (current && !current.sections && !current.picks && !touch.matches) $('look-input')?.focus({ preventScroll: true });
    else if (phoneSized.matches && open) pane.querySelector('h2')?.focus({ preventScroll: true });
  }
}

addEventListener('hashchange', () => { search.value = ''; route({ moved: true }); });
// Clicking the row that is already open still clears a search and closes nothing.
list.addEventListener('click', e => { if (e.target.closest('a[data-id]') && search.value) { search.value = ''; route({ moved: true }); } });
// "All tools" goes back to the list without leaving a lone # in the address.
pane.addEventListener('click', e => {
  if (!e.target.closest('a.back')) return;
  e.preventDefault();
  history.pushState(null, '', location.pathname + location.search);
  route({ moved: true });
});
addEventListener('popstate', () => route({ moved: true }));
search.addEventListener('input', () => route());
search.addEventListener('keydown', e => { if (e.key === 'Escape' && search.value) { search.value = ''; route(); } });
addEventListener('keydown', e => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
  e.preventDefault();
  search.focus();
});
phoneSized.addEventListener('change', () => route());

route();
if (!touch.matches && !location.hash) $('look-input')?.focus({ preventScroll: true });
