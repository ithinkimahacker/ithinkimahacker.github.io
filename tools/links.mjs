// Opens every link in the tool list and says which ones are dead or have moved.
//   node tools/links.mjs            all links
//   node tools/links.mjs maps       only the lists whose id has "maps" in it
// A site that answers 401, 403, 429 or 503 is alive: it only refuses robots. Look at those by hand now and then.
import { GROUPS } from '../data/index.js';

const filter = process.argv[2] || '';
const AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const tools = GROUPS.flatMap(g => g.items).filter(c => c.id.includes(filter)).flatMap(c => c.sections.flatMap(s => s.tools.map(([name, url]) => ({ name, url, list: c.id }))));

async function open(url, tries = 2) {
  for (let n = 0; n < tries; n++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': AGENT, accept: 'text/html,application/xhtml+xml,*/*;q=0.8', 'accept-language': 'en' }, redirect: 'follow', signal: AbortSignal.timeout(25000) });
      await r.body?.cancel();
      return { status: r.status, end: r.url };
    } catch (e) {
      if (n === tries - 1) return { status: 0, error: e.cause?.code || e.cause?.message || e.name };
    }
  }
}

const results = [];
let next = 0;
await Promise.all(Array.from({ length: 12 }, async () => {
  while (next < tools.length) {
    const t = tools[next++];
    results.push({ ...t, ...await open(t.url) });
  }
}));

const host = u => new URL(u).hostname.replace(/^www\./, '');
const dead = results.filter(r => r.status === 0 || r.status === 404 || r.status === 410 || r.status >= 500 && r.status !== 503);
const shut = results.filter(r => [401, 403, 405, 406, 429, 451, 503].includes(r.status) || (r.status >= 400 && r.status < 500 && ![404, 410].includes(r.status) && !dead.includes(r)));
const moved = results.filter(r => r.status >= 200 && r.status < 400 && host(r.end) !== host(r.url));

const show = (title, list, line) => { if (list.length) console.log(`\n${title} (${list.length})\n${list.sort((a, b) => a.list.localeCompare(b.list)).map(line).join('\n')}`); };
show('DEAD OR NO ANSWER', dead, r => `  ${r.list.padEnd(10)} ${r.name.padEnd(34)} ${String(r.status || r.error).padEnd(22)} ${r.url}`);
show('MOVED TO ANOTHER ADDRESS', moved, r => `  ${r.list.padEnd(10)} ${r.name.padEnd(34)} ${r.url} -> ${r.end}`);
show('ALIVE, BUT REFUSES ROBOTS', shut, r => `  ${r.list.padEnd(10)} ${r.name.padEnd(34)} ${r.status} ${r.url}`);
console.log(`\n${results.length} links: ${results.length - dead.length - shut.length} opened, ${shut.length} refuse robots, ${dead.length} dead or silent, ${moved.length} moved.`);

// Second look, in a real browser with no window, at every link that did not simply open.
//   PLAYWRIGHT_FROM=/folder/with/node_modules/ node tools/links.mjs
if (process.env.PLAYWRIGHT_FROM) {
  const { createRequire } = await import('node:module');
  const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM)('playwright-core');
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--mute-audio'] });
  const context = await browser.newContext({ userAgent: AGENT, viewport: { width: 1280, height: 800 }, locale: 'en-US' });
  const again = [...new Set([...dead, ...moved, ...shut])], lines = [];
  let at = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (at < again.length) {
      const t = again[at++], page = await context.newPage();
      let line;
      try {
        const answer = await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 35000 });
        await page.waitForTimeout(2500);
        const title = (await page.title().catch(() => '')).replace(/\s+/g, ' ').slice(0, 50);
        line = `${String(answer?.status() ?? '?').padEnd(4)} ${host(page.url()) === host(t.url) ? '' : `-> ${host(page.url())} `}"${title}"`;
      } catch (e) { line = `FAILED ${e.message.split('\n')[0].slice(0, 70)}`; }
      lines.push(`  ${t.list.padEnd(10)} ${t.name.padEnd(34)} ${line}`);
      await page.close();
    }
  }));
  console.log(`\nIN A REAL BROWSER (${lines.length})\n${lines.sort().join('\n')}`);
  await browser.close();
}
