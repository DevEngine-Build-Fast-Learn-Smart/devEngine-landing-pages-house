#!/usr/bin/env node
// Scaffold a new landing page from templates/landing-page-starter.
// Usage: pnpm new:app <slug> ["Display Title"]
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { APPS_DIR, ROOT, SLUG_PATTERN } from './lib/apps.mjs'

const TEMPLATE = path.join(ROOT, 'templates', 'landing-page-starter')
const SKIP = new Set(['node_modules', 'dist', '.turbo'])

const [slug, titleArg] = process.argv.slice(2)

function fail(message) {
  console.error(`✖ new-app: ${message}`)
  process.exit(1)
}

if (!slug) fail('usage: pnpm new:app <slug> ["Display Title"]')
if (!SLUG_PATTERN.test(slug)) fail(`"${slug}" is not a valid slug — use lowercase-kebab-case, e.g. "northstar" or "luxe-studio".`)
if (/^\d/.test(slug)) fail('slugs must not start with a number — numbering is for catalog order only (use "order" in design.config.json).')

const target = path.join(APPS_DIR, slug)
if (existsSync(target)) fail(`apps/${slug} already exists.`)

const title = titleArg || slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')

cpSync(TEMPLATE, target, {
  recursive: true,
  filter: (src) => !SKIP.has(path.basename(src)),
})

const edit = (file, fn) => {
  const full = path.join(target, file)
  writeFileSync(full, fn(readFileSync(full, 'utf8')))
}

edit('package.json', (text) => {
  const pkg = JSON.parse(text)
  pkg.name = `@devengine/${slug}`
  return `${JSON.stringify(pkg, null, 2)}\n`
})

edit('design.config.json', (text) => {
  const design = JSON.parse(text)
  Object.assign(design, {
    slug,
    title,
    description: `TODO: a concise, truthful description of ${title}.`,
    category: 'TODO',
    tags: [],
    status: 'draft',
  })
  return `${JSON.stringify(design, null, 2)}\n`
})

edit('src/data/site.ts', (text) => text.replace(/name: '[^']*'/, `name: '${title.replace(/'/g, "\\'")}'`))

edit('index.html', (text) =>
  text
    .replace(/<title>.*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1TODO: ${title} description.$2`),
)

writeFileSync(
  path.join(target, 'README.md'),
  `# ${title}

DevEngine landing page — \`@devengine/${slug}\`.

- **Research & art direction:** [docs/research/${slug}.md](../../docs/research/${slug}.md)
- **Metadata:** [design.config.json](./design.config.json)
- **Preview URL (after deployment):** \`https://<OWNER>.github.io/<repo>/${slug}/\`

## Commands

\`\`\`bash
pnpm --filter @devengine/${slug} dev        # local dev server at /
pnpm --filter @devengine/${slug} build      # production build (base "/")
pnpm --filter @devengine/${slug} lint
pnpm --filter @devengine/${slug} typecheck
pnpm build:pages                             # from repo root: build all apps for Pages + assemble dist-site/
\`\`\`

## Assets & credits

List every third-party font, image, icon, 3D model or code snippet here (or in ASSET_CREDITS.md)
with its source URL, license and attribution requirement. Original assets: note that they are original.
`,
)

const research = path.join(ROOT, 'docs', 'research', `${slug}.md`)
if (!existsSync(research)) {
  const template = readFileSync(path.join(ROOT, 'docs', 'research', '_TEMPLATE.md'), 'utf8')
  writeFileSync(research, template.replaceAll('<Design Title>', title).replaceAll('<slug>', slug))
}

console.log(`✔ Created apps/${slug} and docs/research/${slug}.md

Next:
  1. pnpm install
  2. Fill in docs/research/${slug}.md (reference audit + original art direction) BEFORE designing
  3. Update apps/${slug}/design.config.json (description, category, tags, status)
  4. pnpm --filter @devengine/${slug} dev
`)
