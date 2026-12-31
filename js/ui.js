// Small pieces every screen uses. All text that came from a person or another site goes through esc().

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const icon = (name, cls = '') => `<svg class="i ${cls}" aria-hidden="true"><use href="sprite.svg#i-${name}"/></svg>`;

/** A link to another site. It opens in a new tab and tells that site nothing about this one. */
export const link = (url, label = url) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;

/** An inline message. html is trusted: escape what goes into it. */
export function notice(kind, html) {
  const name = { error: 'warning-circle', warn: 'warning', ok: 'check-circle' }[kind] || 'info';
  return `<div class="notice ${kind}"${kind === 'error' ? ' role="alert"' : ''}>${icon(name)}<div>${html}</div></div>`;
}

export const empty = (name, title, text = '') => `<div class="empty">${icon(name)}<b>${esc(title)}</b>${text ? `<p>${esc(text)}</p>` : ''}</div>`;

export const thinking = text => `<div class="thinking"><span class="spin"></span><span role="status">${esc(text)}</span></div>`;

/** rows: [label, html] pairs. Empty ones are left out. */
export const facts = rows => `<dl class="facts">${rows.filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

export const group = rows => `<div class="group">${rows.join('')}</div>`;

/** A row that only shows something. title, detail and end are html. */
export const row = (title, detail = '', end = '') => `<div class="row"><span class="row-main"><b>${title}</b>${detail ? `<small>${detail}</small>` : ''}</span>${end ? `<span class="row-end">${end}</span>` : ''}</div>`;

/** A row that opens another site. */
export const linkRow = (url, title, detail = '') => `<a class="row" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span class="row-main"><b>${esc(title)}</b>${detail ? `<small>${esc(detail)}</small>` : ''}</span>${icon('arrow-up-right')}</a>`;

/** A closed list that opens when its line is clicked. */
export const more = (label, html) => `<details class="more"><summary>${icon('caret-right')}${esc(label)}</summary>${html}</details>`;

export const names = list => `<ul class="look-names">${list.map(n => `<li>${n}</li>`).join('')}</ul>`;

export function toast(text, name = '') {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.innerHTML = `${name ? icon(name) : ''}<span>${esc(text)}</span>`;
  document.body.appendChild(t);
  setTimeout(() => { t.classList.add('off'); setTimeout(() => t.remove(), 300); }, 2600);
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('Copied', 'check'); }
  catch { toast('Your browser blocked copying.'); }
}

export const count = n => Number(n).toLocaleString('en');

/** 3 → "3 leaks", 1 → "1 leak". */
export const plural = (n, one, many = one + 's') => `${count(n)} ${n === 1 ? one : many}`;

/** 137000000 → "137 million". Small numbers stay exact. */
export function about(n) {
  n = Number(n);
  if (!(n > 0)) return '';
  if (n >= 1e9) return `${+(n / 1e9).toFixed(1)} billion`;
  if (n >= 1e6) return `${+(n / 1e6).toFixed(n < 1e7 ? 1 : 0)} million`;
  return count(n);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2019-05" → "May 2019", "2019" → "2019", a full date → "3 May 2019". Anything else comes back as it is. */
export function when(value) {
  const m = String(value || '').match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);
  if (!m) return String(value || '');
  const month = MONTHS[Number(m[2]) - 1];
  return m[3] && month ? `${Number(m[3])} ${month} ${m[1]}` : month ? `${month} ${m[1]}` : m[1];
}

/** fetch that gives up after a while, so one slow site cannot hold a whole check. */
export async function ask(url, { timeout = 12000, ...options } = {}) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), timeout);
  try { return await fetch(url, { ...options, signal: stop.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); }
  finally { clearTimeout(timer); }
}
