/* Tiny static server for local preview: npm run serve → http://localhost:4173 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs')
const port = Number(process.env.PORT || 4173)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.json': 'application/json', '.stl': 'model/stl', '.zip': 'application/zip',
}
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    let p = normalize(decodeURIComponent(url.pathname)).replace(/^[/\\]+/, '')
    if (p === '' || p.endsWith('/') || p.endsWith('\\')) p += 'index.html'
    const file = join(root, p)
    if (!file.startsWith(root)) throw new Error('forbidden')
    const s = await stat(file).catch(() => null)
    if (!s || s.isDirectory()) { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found'); return }
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' })
    res.end(body)
  } catch (e) {
    res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found')
  }
}).listen(port, () => console.log(`Serving docs/ at http://localhost:${port}/`))
