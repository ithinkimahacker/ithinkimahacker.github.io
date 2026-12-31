// Runs the site on your own computer, with the relay built in at /relay.
//   node tools/serve.mjs          then open http://localhost:4173
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import relay from '../relay/worker.mjs';

const root = path.resolve(import.meta.dirname, '..');
const port = Number(process.env.PORT) || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8' };

http.createServer((req, res) => serve(req, res).catch(() => { if (!res.headersSent) res.writeHead(400); res.end(); }))
  .listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));

async function serve(req, res) {
  // Only this computer, asked for by its own name.
  if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '')) { res.writeHead(403).end(); return; }
  const url = new URL(req.url, `http://localhost:${port}`);
  if (url.pathname.startsWith('/relay/')) {
    if (!['GET', 'OPTIONS'].includes(req.method)) { res.writeHead(405).end(); return; }
    // Only the pages this server hands out may use its relay. They send no Origin, or their own.
    const from = req.headers.origin;
    if (from && from !== `http://localhost:${port}` && from !== `http://127.0.0.1:${port}`) { res.writeHead(403).end(); return; }
    const answer = await relay.fetch(new Request(`http://relay.local${url.pathname.slice(6)}${url.search}`, { method: req.method, headers: { origin: `http://localhost:${port}` } }), { LOCAL: true });
    res.writeHead(answer.status, Object.fromEntries(answer.headers));
    res.end(Buffer.from(await answer.arrayBuffer()));
    return;
  }
  let file = path.join(root, decodeURIComponent(url.pathname));
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  // Nothing hidden: no .git, no .gitignore.
  if (path.relative(root, file).split(path.sep).some(part => part.startsWith('.') && part !== '.')) { res.writeHead(404).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404, { 'content-type': TYPES['.html'] }).end(fs.readFileSync(path.join(root, '404.html'))); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}
