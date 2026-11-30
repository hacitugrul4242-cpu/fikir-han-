import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist',import.meta.url));
const base = '/fikir-han-/';
const port = Number(process.env.PREVIEW_PORT || 4173);
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.webp':'image/webp', '.svg':'image/svg+xml',
  '.woff2':'font/woff2', '.txt':'text/plain; charset=utf-8',
};
const server = createServer(async (request,response) => {
  const url = new URL(request.url,'http://localhost');
  if (url.pathname === '/' || url.pathname === base.slice(0,-1)) {
    response.writeHead(302,{ Location:base }).end();
    return;
  }
  try {
    if (!url.pathname.startsWith(base)) throw new Error('Rota bulunamadı');
    const requested = decodeURIComponent(url.pathname.slice(base.length)) || 'index.html';
    const path = resolve(root,requested);
    if (!path.startsWith(root + sep) || !(await stat(path)).isFile()) throw new Error('Dosya bulunamadı');
    response.writeHead(200,{ 'Content-Type':types[extname(path)] || 'application/octet-stream' });
    createReadStream(path).pipe(response);
  } catch {
    response.writeHead(404,{ 'Content-Type':'text/plain; charset=utf-8' }).end('Dosya bulunamadı');
  }
});
server.listen(port,'127.0.0.1',() => console.log(`Local http://127.0.0.1:${port}${base}`));
