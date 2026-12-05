#!/usr/bin/env node
// Serve dist-site/ under the same URL prefix GitHub Pages uses (/<repo>/), so base-path
// mistakes show up locally as broken assets instead of after deployment.
// Usage: pnpm preview:pages [--port 4173]
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import path from 'node:path'
import { ROOT, siteBasePath } from './lib/apps.mjs'

const OUT_DIR = path.join(ROOT, 'dist-site')
const portIndex = process.argv.indexOf('--port')
const PORT = portIndex > -1 ? Number(process.argv[portIndex + 1]) : 4173
const BASE = siteBasePath()

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8',
}

if (!existsSync(OUT_DIR)) {
  console.error('dist-site/ not found. Run `pnpm build:pages` first.')
  process.exit(1)
}

function send(res, status, file) {
  res.writeHead(status, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream' })
  createReadStream(file).pipe(res)
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost')
  if (url.pathname === '/' && BASE !== '/') {
    res.writeHead(302, { Location: BASE }).end()
    return
  }
  const notFound = () => send(res, 404, path.join(OUT_DIR, '404.html'))
  if (!url.pathname.startsWith(BASE)) return notFound()

  const relative = decodeURIComponent(url.pathname.slice(BASE.length))
  let file = path.resolve(OUT_DIR, relative)
  if (file !== OUT_DIR && !file.startsWith(OUT_DIR + path.sep)) return notFound()

  if (existsSync(file) && statSync(file).isDirectory()) {
    // Mirror GitHub Pages: /slug → /slug/
    if (!url.pathname.endsWith('/')) {
      res.writeHead(301, { Location: `${url.pathname}/` }).end()
      return
    }
    file = path.join(file, 'index.html')
  }
  if (!existsSync(file)) return notFound()
  send(res, 200, file)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `Port ${PORT} is already in use — a preview server is probably already running.\n` +
        `  • It serves files straight from dist-site/, so just refresh http://localhost:${PORT}${BASE}\n` +
        `  • Or use another port:  pnpm preview:pages --port 4174\n` +
        `  • Or find and stop the other process:  lsof -i :${PORT}`,
    )
    process.exit(1)
  }
  throw error
})

server.listen(PORT, () => {
  console.log(`Serving dist-site/ at http://localhost:${PORT}${BASE}`)
})
