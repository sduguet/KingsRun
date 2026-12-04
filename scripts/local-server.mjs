// Serveur local pour tester le jeu sans Vercel : `npm run local` puis http://localhost:3000
// Reproduit ce que fait Vercel : fichiers de public/, URLs sans .html, rewrites de vercel.json et fonctions api/.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT) || 3000;

// Charge .env.local (ou .env) dans process.env
for (const name of ['.env.local', '.env']) {
  const file = path.join(ROOT, name);
  if (!fs.existsSync(file)) continue;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const middleware = await import(pathToFileURL(path.join(ROOT, 'middleware.js')).href);
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.json': 'application/json', '.txt': 'text/plain',
};

async function handleApi(name, url, req, res) {
  const file = path.join(ROOT, 'api', `${name}.js`);
  if (!/^[A-Za-z0-9_-]+$/.test(name) || !fs.existsSync(file)) {
    res.statusCode = 404;
    return res.end('404');
  }
  const mod = await import(pathToFileURL(file).href);

  // Mêmes aides que Vercel : req.query, req.body, res.status(), res.json()
  req.query = Object.fromEntries(url.searchParams);
  let raw = '';
  for await (const chunk of req) raw += chunk;
  const type = req.headers['content-type'] || '';
  if (type.includes('application/json')) {
    try { req.body = JSON.parse(raw || '{}'); } catch { req.body = {}; }
  } else if (type.includes('application/x-www-form-urlencoded')) {
    req.body = Object.fromEntries(new URLSearchParams(raw));
  }
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); return res; };

  await mod.default(req, res);
}

function serveStatic(pathname, res) {
  let file = path.normalize(path.join(PUBLIC, pathname));
  if (!file.startsWith(PUBLIC)) { res.statusCode = 403; return res.end(); }
  if (pathname === '/') file = path.join(PUBLIC, 'index.html');
  else if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file += '.html';
  if (!fs.existsSync(file)) { res.statusCode = 404; return res.end('404'); }
  res.setHeader('Content-Type', types[path.extname(file).toLowerCase()] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    let pathname = decodeURIComponent(url.pathname);
    for (const r of config.rewrites || []) if (pathname === r.source) pathname = r.destination;

    if (pathname.startsWith('/api/')) return await handleApi(pathname.slice(5), url, req, res);

    // Même protection que middleware.js sur Vercel
    if (middleware.config.matcher.includes(pathname)) {
      const result = await middleware.default(new Request(`http://localhost:${PORT}${req.url}`, {
        headers: { cookie: req.headers.cookie || '' },
      }));
      if (result) {
        res.statusCode = result.status;
        result.headers.forEach((value, key) => res.setHeader(key, value));
        return res.end();
      }
    }

    serveStatic(pathname, res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.statusCode = 500;
    res.end('Erreur serveur : ' + err.message);
  }
}).listen(PORT, () => {
  console.log(`The King's Run tourne sur http://localhost:${PORT}`);
  if (!process.env.DATABASE_URL) console.warn('⚠ DATABASE_URL manquante : remplis .env.local');
  if (!process.env.SESSION_SECRET) console.warn('⚠ SESSION_SECRET manquante : remplis .env.local');
});
