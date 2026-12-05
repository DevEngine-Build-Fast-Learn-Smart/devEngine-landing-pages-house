// Renders the internal preview catalog (dist-site/index.html) and 404 page.
// Output is deterministic (no timestamps) so identical inputs produce identical files.

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch])

const STYLES = `
:root{--bg:#f6f5f2;--fg:#17181b;--muted:#5d6068;--line:#dcdad4;--card:#fff;--accent:#7a5a00;color-scheme:light dark}
@media (prefers-color-scheme:dark){:root{--bg:#101114;--fg:#eeece7;--muted:#a3a6ad;--line:#2a2d33;--card:#17191d;--accent:#f2c14e}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:72rem;margin:0 auto;padding:4rem 1rem 5rem}
@media (min-width:40rem){main{padding:5rem 2rem 6rem}}
.eyebrow{font-size:.75rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin:0}
h1{font-size:clamp(2rem,5vw,3.25rem);line-height:1.1;letter-spacing:-.02em;margin:.75rem 0 1rem}
.lede{max-width:44rem;color:var(--muted);margin:0}
ul.grid{list-style:none;padding:0;margin:3rem 0 0;display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,18rem),1fr))}
.card{display:flex;flex-direction:column;gap:.5rem;height:100%;padding:1.5rem;background:var(--card);border:1px solid var(--line);border-radius:1rem;color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.card:hover{border-color:var(--accent);transform:translateY(-2px)}
.card:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.card h2{font-size:1.25rem;margin:0}
.meta{display:flex;gap:.5rem;flex-wrap:wrap;font-size:.8rem;color:var(--muted)}
.pill{border:1px solid var(--line);border-radius:999px;padding:.1rem .6rem}
.card p{margin:0;color:var(--muted);flex:1}
.go{color:var(--accent);font-weight:600;font-size:.9rem}
.empty{margin-top:3rem;padding:2rem;border:1px dashed var(--line);border-radius:1rem}
.empty h2{margin-top:0;font-size:1.25rem}
code{font-size:.9em;background:var(--line);padding:.1rem .35rem;border-radius:.3rem}
footer{margin-top:4rem;font-size:.85rem;color:var(--muted)}
@media (prefers-reduced-motion:reduce){.card{transition:none}.card:hover{transform:none}}
`

function page(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(title)}</title>
<style>${STYLES}</style>
</head>
<body>
${body}
</body>
</html>
`
}

function card(design) {
  return `<li><a class="card" href="./${escapeHtml(design.path)}">
<div class="meta"><span class="pill">${escapeHtml(design.category)}</span><span class="pill">${escapeHtml(design.status)}</span></div>
<h2>${escapeHtml(design.title)}</h2>
<p>${escapeHtml(design.description)}</p>
<span class="go" aria-hidden="true">Open preview →</span>
</a></li>`
}

export function renderCatalog(designs) {
  const list = designs.length
    ? `<ul class="grid" aria-label="Landing-page previews">\n${designs.map(card).join('\n')}\n</ul>`
    : `<section class="empty" aria-labelledby="empty-title">
<h2 id="empty-title">No designs published yet</h2>
<p>The pipeline is working, but <code>apps/</code> doesn't contain a deployable landing page yet.
Create one with <code>pnpm new:app &lt;slug&gt;</code>, then push to <code>main</code>.</p>
</section>`

  return page(
    'DevEngine Landing Pages — Preview Catalog',
    `<main>
<p class="eyebrow">DevEngine · Internal preview catalog</p>
<h1>Landing-page previews</h1>
<p class="lede">Static demo builds of DevEngine landing-page designs, for review and QA. This is a technical index, not the DevEngine marketplace.</p>
${list}
<footer>${designs.length} design${designs.length === 1 ? '' : 's'} in this build.</footer>
</main>`,
  )
}

export function renderNotFound(basePath) {
  return page(
    'Page not found — DevEngine Landing Pages',
    `<main>
<p class="eyebrow">404</p>
<h1>That page doesn't exist</h1>
<p class="lede">The design may have been renamed or removed. <a href="${escapeHtml(basePath)}" style="color:var(--accent)">Go to the preview catalog</a>.</p>
</main>`,
  )
}
