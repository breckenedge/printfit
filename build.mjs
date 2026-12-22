/*
 * PrintFit build: bundles the browser app with esbuild and assembles docs/
 * (the folder GitHub Pages serves).
 */
import { build } from 'esbuild'
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, copyFileSync, writeFileSync, statSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const docs = join(root, 'docs')
const site = join(root, 'site')

rmSync(docs, { recursive: true, force: true })
mkdirSync(join(docs, 'assets'), { recursive: true })
mkdirSync(join(docs, 'fonts'), { recursive: true })

const result = await build({
  entryPoints: { app: join(root, 'src/main.js') },
  bundle: true,
  minify: true,
  format: 'esm',
  splitting: true,
  target: ['es2020', 'chrome100', 'firefox100', 'safari15.4', 'edge100'],
  outdir: join(docs, 'assets'),
  // Content-hash the entry name so every deploy gets a NEW app-<hash>.js URL.
  // A stable filename (app.js) is cached ~10 min by the Pages CDN *and* by
  // browsers, so returning visitors keep an old chunk map pointing at old
  // chunks — which is exactly what made the live site run stale JS.
  entryNames: '[name]-[hash]',
  chunkNames: 'chunk-[hash]',
  legalComments: 'none',
  metafile: true,
  logLevel: 'warning',
})
if (result.errors.length) process.exit(1)

// Locate the emitted entry bundle and rewrite the HTML <script>/<preload>
// references from the stable `app.js` to the hashed filename.
let entryOut = 'app.js'
for (const out of Object.keys(result.metafile.outputs)) {
  const base = out.split(/[\\/]/).pop()
  if (/^app-.*\.js$/.test(base)) { entryOut = base; break }
}
for (const html of [join(site, 'index.html'), join(site, 'skadisfit', 'index.html')]) {
  if (!existsSync(html)) continue
  const text = readFileSync(html, 'utf8')
  // Match the plain entry (app.js) or a previously-inserted hashed entry
  // (app-<hash>.js; esbuild hashes are uppercase+digits), so every rebuild
  // points at the newest bundle instead of leaving a dangling stale hash.
  const updated = text.replace(/assets\/app(?:-[A-Za-z0-9]*)?\.js/g, 'assets/' + entryOut)
  if (updated !== text) writeFileSync(html, updated)
}

// CSS + fonts
copyFileSync(join(root, 'src/styles.css'), join(docs, 'assets/styles.css'))
copyFileSync(join(root, 'src/guides.css'), join(docs, 'assets/guides.css'))
copyFileSync(join(root, 'src/skadis.css'), join(docs, 'assets/skadis.css'))
copyFileSync(join(root, 'src/analytics.js'), join(docs, 'assets/analytics.js'))
copyFileSync(
  join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),
  join(docs, 'fonts/inter-latin-wght-normal.woff2'),
)
copyFileSync(
  join(root, 'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2'),
  join(docs, 'fonts/space-grotesk-latin-wght-normal.woff2'),
)

// Static site files
for (const f of ['index.html', 'pro-bins.png', 'free-bins.png', 'favicon.svg', 'favicon.ico', 'robots.txt', 'sitemap.xml', 'og.png', 'CNAME', '404.html', '6831b8a1baf4dcc107df401065337068.txt']) {
  const src = join(site, f)
  if (existsSync(src)) copyFileSync(src, join(docs, f))
}
// Guides + downloadable sample STLs
if (existsSync(join(site, 'guides'))) cpSync(join(site, 'guides'), join(docs, 'guides'), { recursive: true })
if (existsSync(join(site, 'skadisfit'))) cpSync(join(site, 'skadisfit'), join(docs, 'skadisfit'), { recursive: true })
if (existsSync(join(root, 'samples'))) cpSync(join(root, 'samples'), join(docs, 'samples'), { recursive: true })
writeFileSync(join(docs, '.nojekyll'), '')

let total = 0
for (const f of readdirSync(docs, { recursive: true })) {
  const p = join(docs, f)
  if (statSync(p).isFile()) total += statSync(p).size
}
console.log(`Built docs/ (${(total / 1024).toFixed(0)} KB total)`)
