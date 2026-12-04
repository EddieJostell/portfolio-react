import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { TIPS, TIP_IDS } from './tips.mjs';
import { LAYOUTS, LAYOUT_IDS } from './layouts.mjs';

const PUBLIC_DIR = fileURLToPath(new URL('./public/', import.meta.url));
const STATIC_FILES = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/styles.css': { file: 'styles.css', type: 'text/css; charset=utf-8' },
  '/app.js': { file: 'app.js', type: 'text/javascript; charset=utf-8' },
};
const MAX_BODY_BYTES = 1024;

export function createTipState() {
  return { done: new Set(), favoriteLayout: null };
}

export function layoutSnapshot(state) {
  return {
    favorite: state.favoriteLayout,
    layouts: LAYOUTS.map(({ id, name, summary, pros, cons, css }) => ({
      id,
      name,
      summary,
      pros,
      cons,
      css,
      favorite: state.favoriteLayout === id,
    })),
  };
}

export function setFavoriteLayout(state, layoutId) {
  if (layoutId !== null && (typeof layoutId !== 'string' || !LAYOUT_IDS.has(layoutId))) {
    return { ok: false, error: `Unknown layoutId: ${String(layoutId)}` };
  }
  state.favoriteLayout = layoutId;
  return { ok: true };
}

function publicState(state) {
  return { done: [...state.done], favoriteLayout: state.favoriteLayout };
}

export function snapshot(state) {
  return TIPS.map(({ id, category, priority, title }) => ({
    id,
    category,
    priority,
    title,
    done: state.done.has(id),
  }));
}

export function setTipDone(state, tipId, done) {
  if (typeof tipId !== 'string' || !TIP_IDS.has(tipId)) {
    return { ok: false, error: `Unknown tipId: ${String(tipId)}` };
  }
  if (typeof done !== 'boolean') {
    return { ok: false, error: '"done" must be a boolean.' };
  }
  if (done) state.done.add(tipId);
  else state.done.delete(tipId);
  return { ok: true };
}

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

/**
 * Starts a loopback HTTP server for one canvas instance. Returns the URL,
 * a `broadcast` function that pushes state to connected pages over SSE,
 * and `close`.
 */
export async function startInstanceServer(state, log) {
  const clients = new Set();
  let origin = '';

  const broadcast = () => {
    const payload = `event: state\ndata: ${JSON.stringify(publicState(state))}\n\n`;
    for (const client of clients) client.write(payload);
  };

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', origin || 'http://127.0.0.1');

      if (req.method === 'GET' && STATIC_FILES[url.pathname]) {
        const { file, type } = STATIC_FILES[url.pathname];
        const body = await readFile(path.join(PUBLIC_DIR, file));
        send(res, 200, body, type);
        return;
      }

      if (req.method === 'GET' && url.pathname === '/api/state') {
        send(res, 200, { tips: TIPS, layouts: LAYOUTS, ...publicState(state) });
        return;
      }

      if (req.method === 'GET' && url.pathname === '/events') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-store',
          Connection: 'keep-alive',
        });
        res.write(': connected\n\n');
        clients.add(res);
        req.on('close', () => clients.delete(res));
        return;
      }

      const tipMatch = /^\/api\/tips\/([a-z0-9-]+)$/.exec(url.pathname);
      const isFavorite = url.pathname === '/api/favorite-layout';
      if (req.method === 'POST' && (tipMatch || isFavorite)) {
        const requestOrigin = req.headers.origin;
        if (requestOrigin && requestOrigin !== origin) {
          send(res, 403, { error: 'Cross-origin requests are not allowed.' });
          return;
        }
        if (!String(req.headers['content-type'] ?? '').startsWith('application/json')) {
          send(res, 415, { error: 'Expected application/json.' });
          return;
        }
        const body = await readJsonBody(req);
        const result = tipMatch
          ? setTipDone(state, tipMatch[1], body?.done)
          : setFavoriteLayout(state, body?.layoutId ?? null);
        if (!result.ok) {
          send(res, 400, { error: result.error });
          return;
        }
        broadcast();
        send(res, 200, publicState(state));
        return;
      }

      send(res, 404, { error: 'Not found' });
    } catch (error) {
      log?.(`about-layout-tips request failed: ${error?.message ?? error}`);
      if (!res.headersSent) send(res, 500, { error: 'Internal error' });
      else res.end();
    }
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject);
      resolve();
    });
  });

  const { port } = server.address();
  origin = `http://127.0.0.1:${port}`;

  return {
    url: `${origin}/`,
    broadcast,
    close: () =>
      new Promise((resolve) => {
        for (const client of clients) client.end();
        clients.clear();
        server.close(() => resolve());
        server.closeAllConnections?.();
      }),
  };
}
