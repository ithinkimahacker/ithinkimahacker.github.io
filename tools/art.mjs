// Makes the two pictures the site needs: og.png (shown when the link is shared) and apple-touch-icon.png.
// og.png is a real picture of the page, so run the site first:  node tools/serve.mjs &
//   PLAYWRIGHT_FROM=/folder/with/node_modules/ node tools/art.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)('playwright-core');
const root = path.resolve(import.meta.dirname, '..');
const site = process.env.SITE || 'http://localhost:4173/';
const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--mute-audio'] });

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
await page.goto(`${site}#feels-illegal`);
await page.waitForSelector('#look-pane .tool');
await page.mouse.move(0, 0);
await page.screenshot({ path: path.join(root, 'og.png') });

// The phone home-screen icon: the tab icon with square corners, because the phone rounds them itself.
const icon = fs.readFileSync(path.join(root, 'favicon.svg'), 'utf8').replace(' rx="58"', '');
// A new page, because the site's own rules do not allow styles written into the page.
const small = await browser.newPage({ viewport: { width: 180, height: 180 } });
await small.setContent(`<style>html,body{margin:0}svg{display:block;width:180px;height:180px}</style>${icon}`);
await small.screenshot({ path: path.join(root, 'apple-touch-icon.png') });

await browser.close();
console.log('og.png and apple-touch-icon.png written.');
