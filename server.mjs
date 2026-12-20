import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const port = Number(process.env.PORT) || 8080;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function sendFile(req, res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  const isAsset = filePath.includes(`${path.sep}_astro${path.sep}`);
  const cacheControl =
    statusCode === 404
      ? 'no-cache'
      : isAsset
        ? 'public, max-age=31536000, immutable'
        : ext === '.html'
          ? 'public, max-age=300'
          : 'public, max-age=86400';

  const stat = fs.statSync(filePath);
  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Cache-Control': cacheControl,
  });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

function send404(req, res) {
  const notFoundPath = path.join(distDir, '404.html');
  if (fs.existsSync(notFoundPath) && fs.statSync(notFoundPath).isFile()) {
    sendFile(req, res, notFoundPath, 404);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let rawUrl;
  try {
    rawUrl = new URL(req.url || '/', 'http://localhost');
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(rawUrl.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (pathname.includes('\0')) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const relativePath = pathname.replace(/^\/+/, '');
  const target = path.resolve(distDir, relativePath);
  if (target !== distDir && !target.startsWith(`${distDir}${path.sep}`)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (pathname.endsWith('/')) {
    const indexFile = path.join(target, 'index.html');
    if (fs.existsSync(indexFile) && fs.statSync(indexFile).isFile()) {
      sendFile(req, res, indexFile, 200);
      return;
    }
    send404(req, res);
    return;
  }

  if (fs.existsSync(target) && fs.statSync(target).isFile()) {
    sendFile(req, res, target, 200);
    return;
  }

  const dirIndex = path.join(target, 'index.html');
  if (fs.existsSync(dirIndex) && fs.statSync(dirIndex).isFile()) {
    res.writeHead(301, { Location: `${pathname}/${rawUrl.search}` });
    res.end();
    return;
  }

  send404(req, res);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Euro EDGE static server listening on http://0.0.0.0:${port}`);
});
