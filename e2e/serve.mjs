import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve(process.env['E2E_ROOT'] ?? 'dist/paint-brayan/browser');
const host = '127.0.0.1';
const port = Number(process.env['PORT'] ?? 4300);

const CONTENT_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff2': 'font/woff2',
};

async function resolveFile(pathname) {
  const requested = normalize(join(root, pathname));
  if (requested !== root && !requested.startsWith(root + sep)) {
    return { status: 403 };
  }

  try {
    const info = await stat(requested);
    if (info.isDirectory()) {
      return { file: join(requested, 'index.html') };
    }
    if (info.isFile()) {
      return { file: requested };
    }
  } catch {
    // Missing file: routes have no extension and fall back to the app shell.
  }

  return extname(requested) ? { status: 404 } : { file: join(root, 'index.html') };
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://${host}:${port}`);
  const resolved = await resolveFile(decodeURIComponent(url.pathname));

  if (!resolved.file) {
    response.writeHead(resolved.status ?? 404).end('Not found');
    return;
  }

  try {
    const body = await readFile(resolved.file);
    response.writeHead(200, {
      'Content-Type': CONTENT_TYPES[extname(resolved.file)] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    response.end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

server.listen(port, host, () => {
  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  console.log(`E2E server on http://${host}:${actualPort}`);
});
