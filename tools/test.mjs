// Opens the site in a real browser with no window and tries every check.
//   node tools/serve.mjs &        (in one terminal)
//   PLAYWRIGHT_FROM=/folder/with/node_modules/ node tools/test.mjs
// PLAYWRIGHT_FROM is any folder where playwright-core is installed. CHROME can point at a browser to use.
import { createRequire } from 'node:module';

const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)('playwright-core');
const site = process.env.SITE || 'http://localhost:4173/';
const only = process.argv[2] || 'all';
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--mute-audio'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
// NORELAY=1 tests the site as it is on the public address, where the relay is off.
if (process.env.NORELAY) await page.route('**/js/config.js', async route => { const r = await route.fetch(); route.fulfill({ response: r, body: (await r.text()).replace("LOCAL ? '/relay' : ''", "''") }); });
const problems = [];
page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|CORS policy|status of 4|status of 5/.test(m.text())) problems.push(`console: ${m.text()}`); });
page.on('pageerror', e => problems.push(`page error: ${e.message}`));

const text = sel => page.locator(sel).innerText();
async function run(id, value, done = '#look-result .notice, #look-result .facts') {
  await page.goto(`${site}#${id}`);
  await page.fill('#look-input', value);
  await page.click('#look-form button[type=submit]');
  await page.waitForSelector(done, { timeout: 60000 });
  await page.waitForFunction(() => !document.querySelector('#look-result .thinking'), null, { timeout: 90000 });
  return (await text('#look-result')).replace(/\n+/g, '\n');
}

await page.goto(site);
await page.waitForSelector('#look-list .row');
console.log('rows in the list:', await page.locator('#look-list .row').count(), '| search box says:', await page.getAttribute('#look-search', 'placeholder'));

if (only === 'all' || only === 'sites') {
  // Every username site, with names that exist on most sites and one that exists nowhere.
  const table = await page.evaluate(async () => {
    const { SITES } = await import('./js/sites.js');
    const names = ['test', 'john', 'admin', 'zzq9x7k2nope441'];
    return Promise.all(SITES.map(async s => {
      const answers = await Promise.all(names.map(async n => {
        if (s.allowed && !s.allowed.test(n)) return 'skip';
        try { return (await s.test(n)) ? 'yes' : 'no'; } catch (e) { return `? ${e.name === 'AbortError' ? 'slow' : e.message}`.slice(0, 28); }
      }));
      return [s.name, ...answers];
    }));
  });
  let good = 0;
  for (const [name, ...a] of table) {
    const ok = a.slice(0, 3).includes('yes') && a[3] === 'no';
    if (ok) good++;
    console.log(`${ok ? 'ok  ' : 'LOOK'} ${name.padEnd(22)} ${a.map(x => x.padEnd(10)).join(' ')}`);
  }
  console.log(`username sites that say yes and no correctly: ${good} of ${table.length}`);
}

if (only === 'all' || only === 'checks') {
  console.log('\n--- email\n' + (await run('email', 'test@example.com')).slice(0, 900));
  console.log('\n--- email, wrong\n' + (await run('email', 'not an email')).slice(0, 200));
  console.log('\n--- phone\n' + (await run('phone', '+1 202 555 0123')).slice(0, 1200));
  console.log('\n--- phone, wrong\n' + (await run('phone', '12')).slice(0, 200));
  console.log('\n--- password\n' + (await run('password', 'password')).slice(0, 300));
  console.log('\n--- password, random\n' + (await run('password', 'k3#Vq9!zzTT-plover-88-walnut')).slice(0, 300));
  await page.goto(`${site}#username`);
  await page.fill('#look-input', 'test');
  await page.click('#look-form button[type=submit]');
  await page.waitForFunction(() => !document.querySelector('#look-result .thinking'), null, { timeout: 90000 });
  console.log('\n--- username\n' + (await text('#look-result')).replace(/\n+/g, '\n').slice(0, 1500));
}

if (only === 'all' || only === 'page') {
  await page.goto(site);
  await page.fill('#look-search', 'plane');
  console.log('\n--- search "plane":', await text('#look-pane p >> nth=0'), '|', await page.locator('#look-pane .tool').count(), 'rows');
  await page.fill('#look-search', 'zzzzzz');
  console.log('--- search "zzzzzz":', (await text('#look-pane')).replace(/\n+/g, ' | '));
  await page.fill('#look-search', '');
  await page.click('#look-list a[data-id=transport]');
  console.log('--- category:', await text('#look-pane h2'), '|', await page.locator('#look-pane .tool').count(), 'tools | title:', await page.title());
  await page.goto(`${site}#feels-illegal`);
  console.log('--- picks:', await page.locator('#look-pane .tool').count(), 'tools');
  // A phone: the list first, then one thing at a time, and nothing wider than the screen.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const hash of ['', '#email', '#maps', '#feels-illegal', '#username']) {
    await page.goto(site + hash);
    await page.waitForTimeout(150);
    const wide = await page.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width && r.right > innerWidth + 1 && getComputedStyle(el).position !== 'fixed') out.push(`${el.tagName}.${el.className}`.slice(0, 40)); }
      return { scroll: document.documentElement.scrollWidth, list: !!document.querySelector('.look-side')?.offsetParent, pane: !!document.querySelector('.look-pane')?.offsetParent, out: out.slice(0, 5) };
    });
    console.log(`--- phone ${hash || '(start)'}: page width ${wide.scroll}, list ${wide.list ? 'shown' : 'hidden'}, pane ${wide.pane ? 'shown' : 'hidden'}${wide.out.length ? ', too wide: ' + wide.out.join(', ') : ''}`);
  }
}

console.log(problems.length ? `\nPROBLEMS\n${problems.join('\n')}` : '\nNo page errors.');
await browser.close();
