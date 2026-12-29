// Servidor local: o hub em /gameshub/ e, no resto, os jogos que estão no ar, como no GitHub Pages.
// Uso: node scripts/servir.mjs [porta] [host]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const RAIZ = join(import.meta.dirname, '..');
const SITE = 'https://willianjohan.github.io';
const PASTA = '/gameshub/';
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

async function daPasta(caminho, res) {
  const arquivo = caminho.slice(PASTA.length) || 'index.html';
  const corpo = await readFile(join(RAIZ, arquivo));
  res.writeHead(200, { 'content-type': TIPOS[extname(arquivo)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(corpo);
}
async function doSite(url, res) {
  const r = await fetch(SITE + url.pathname + url.search);
  res.writeHead(r.status, { 'content-type': r.headers.get('content-type') ?? 'application/octet-stream' }).end(Buffer.from(await r.arrayBuffer()));
}
export function servir(porta = 7480, host = '127.0.0.1') {
  const s = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    const caminho = normalize(decodeURIComponent(url.pathname));
    try {
      if (caminho === '/') return res.writeHead(302, { location: PASTA }).end();
      if (caminho.includes('/.')) throw new Error('escondido');
      await (caminho.startsWith(PASTA) ? daPasta(caminho, res) : doSite(url, res));
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((ok) => s.listen(porta, host, () => ok(s)));
}
if (import.meta.main) {
  const [p, h] = process.argv.slice(2);
  const s = await servir(p === undefined ? undefined : Number(p), h);
  console.log(`http://127.0.0.1:${s.address().port}${PASTA}`);
}
