import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const PUBLIC = path.join(__dirname, 'public');
const REVIEWERS_DIR = path.join(PUBLIC, 'reviewers');
const HUMAN_FILE = path.join(REVIEWERS_DIR, 'human.json');
const PORT = Number(process.env.PORT || 4190);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendFile(res, filePath, noCache = false) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream' };
  if (noCache) headers['Cache-Control'] = 'no-store';
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  // Live API for persisting human quiz votes to disk
  if (pathname === '/api/human-votes') {
    if (req.method === 'GET') {
      if (!fs.existsSync(HUMAN_FILE)) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end('{}');
        return;
      }
      sendFile(res, HUMAN_FILE, true);
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > 512_000) req.destroy();
      });
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          fs.mkdirSync(REVIEWERS_DIR, { recursive: true });
          fs.writeFileSync(HUMAN_FILE, JSON.stringify(parsed, null, 2), 'utf-8');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true }));
        } catch {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: 'Invalid JSON' }));
        }
      });
      return;
    }
  }

  // Always serve /reviewers/* live from public/reviewers/ so AI reviewer JSONs appear without rebuild!
  if (pathname.startsWith('/reviewers/')) {
    const safeRel = path.normalize(pathname.replace(/^\/reviewers\//, '')).replace(/^(\.\.[/\\])+/, '');
    sendFile(res, path.join(REVIEWERS_DIR, safeRel), true);
    return;
  }

  // Serve static files from dist/ (falling back to public/ for blind images)
  const cleanRel = path.normalize(pathname.replace(/^\/+/, '')).replace(/^(\.\.[/\\])+/, '');
  if (cleanRel) {
    const distCandidate = path.join(DIST, cleanRel);
    if (fs.existsSync(distCandidate) && fs.statSync(distCandidate).isFile()) {
      sendFile(res, distCandidate);
      return;
    }
    const pubCandidate = path.join(PUBLIC, cleanRel);
    if (fs.existsSync(pubCandidate) && fs.statSync(pubCandidate).isFile()) {
      sendFile(res, pubCandidate);
      return;
    }
  }

  // SPA fallback
  sendFile(res, path.join(DIST, 'index.html'), true);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Design Skill Bake-Off Report Site listening at http://localhost:${PORT}`);
});
