// Builds sprite.svg and favicon.svg from the Phosphor icons (MIT). Run it after you use a new icon name.
//   PHOSPHOR_DIR=/path/to/phosphor/assets node tools/sprite.mjs
// PHOSPHOR_DIR is the folder that holds "regular" and "fill", from https://github.com/phosphor-icons/core
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dir = process.env.PHOSPHOR_DIR;
if (!dir || !fs.existsSync(path.join(dir, 'regular'))) {
  console.error('Set PHOSPHOR_DIR to the folder that holds the Phosphor "regular" and "fill" icons.');
  process.exit(1);
}

// Icons the page draws by name in code. Icons named in the data and the checks are found by reading the files.
const names = new Set(['magnifying-glass', 'caret-right', 'caret-left', 'arrow-up-right', 'warning', 'warning-circle', 'check-circle', 'check', 'info']);
for (const folder of ['js', 'data']) {
  for (const file of fs.readdirSync(path.join(root, folder))) {
    const text = fs.readFileSync(path.join(root, folder, file), 'utf8');
    for (const m of text.matchAll(/icon(?:: |\()'([a-z0-9-]+)'/g)) names.add(m[1]);
  }
}

const inner = file => fs.readFileSync(file, 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
const symbols = [...names].sort().map(n => {
  const file = path.join(dir, 'regular', `${n}.svg`);
  if (!fs.existsSync(file)) { console.error(`No Phosphor icon is called "${n}".`); process.exit(1); }
  return `<symbol id="i-${n}" viewBox="0 0 256 256">${inner(file)}</symbol>`;
});
fs.writeFileSync(path.join(root, 'sprite.svg'), `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor">\n${symbols.join('\n')}\n</svg>\n`);

// The tab icon: the detective, white on the site's blue.
const mark = inner(path.join(dir, 'fill', 'detective-fill.svg'));
fs.writeFileSync(path.join(root, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="58" fill="#0071e3"/><g fill="#fff" transform="translate(42 42) scale(.672)">${mark}</g></svg>\n`);

console.log(`sprite.svg: ${symbols.length} icons. favicon.svg written.`);
