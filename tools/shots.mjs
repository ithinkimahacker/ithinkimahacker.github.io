// Takes pictures of the site at computer and phone size, light and dark, into shots/ (not published).
//   node tools/serve.mjs &
//   PLAYWRIGHT_FROM=/folder/with/node_modules/ node tools/shots.mjs [name-filter]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)('playwright-core');
const site = process.env.SITE || 'http://localhost:4173/';
const out = path.resolve(import.meta.dirname, '..', 'shots');
const filter = process.argv[2] || '';
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--mute-audio'] });
const SIZES = { pc: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };

async function lookUp(page, id, value) {
  await page.goto(`${site}#${id}`);
  await page.fill('#look-input', value);
  await page.click('#look-form button[type=submit]');
  await page.waitForSelector('#look-result .notice, #look-result .facts, #look-result .group', { timeout: 60000 });
  await page.waitForFunction(() => !document.querySelector('#look-result .thinking'), null, { timeout: 90000 });
}
const SHOTS = [
  ['start', async page => { await page.goto(site); }],
  ['email', page => lookUp(page, 'email', 'test@example.com'), true],
  ['phone', page => lookUp(page, 'phone', '+1 202 555 0123'), true],
  ['username', page => lookUp(page, 'username', 'test'), true],
  ['password', page => lookUp(page, 'password', 'password')],
  ['error', page => lookUp(page, 'email', 'not an email')],
  ['maps', async page => { await page.goto(`${site}#maps`); }, true],
  ['picks', async page => { await page.goto(`${site}#feels-illegal`); }],
  ['remove', async page => { await page.goto(`${site}#remove`); }],
  ['search', async page => { await page.goto(site); await page.fill('#look-search', 'face'); }],
  ['nothing', async page => { await page.goto(site); await page.fill('#look-search', 'zzzzzz'); }]
];

for (const [size, viewport] of Object.entries(SIZES)) {
  for (const scheme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport, colorScheme: scheme, deviceScaleFactor: size === 'phone' ? 2 : 1, hasTouch: size === 'phone', isMobile: size === 'phone' });
    const page = await context.newPage();
    // NORELAY=1 shows the site as it is on the public address, where the relay is off.
    if (process.env.NORELAY) await page.route('**/js/config.js', async route => { const r = await route.fetch(); route.fulfill({ response: r, body: (await r.text()).replace("LOCAL ? '/relay' : ''", "''") }); });
    for (const [name, go, whole] of SHOTS) {
      const file = `${size}-${scheme}-${name}`;
      if (filter && !file.includes(filter)) continue;
      if (scheme === 'dark' && !['start', 'email', 'maps', 'username'].includes(name) && !filter) continue;
      try {
        await go(page);
        await page.waitForTimeout(250);
        await page.screenshot({ path: path.join(out, `${file}.png`) });
        if (whole) await page.screenshot({ path: path.join(out, `${file}-whole.png`), fullPage: true });
        console.log(file);
      } catch (e) { console.log(`${file}: ${e.message.split('\n')[0]}`); }
    }
    await context.close();
  }
}
await browser.close();
