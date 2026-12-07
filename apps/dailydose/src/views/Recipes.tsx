import { useState } from 'react'
import { defaultVariant, money, productById } from '../data/catalog.ts'
import { recipeBySlug, recipes } from '../data/content.ts'
import { images } from '../data/images.ts'
import { Icon } from '../components/Icon.tsx'
import { Picture } from '../components/Picture.tsx'
import { link, useRoute } from '../lib/router.ts'
import { useShop } from '../lib/shop.tsx'

export function RecipesView() {
  const route = useRoute()
  const { addMany } = useShop()
  const single = route.value ? recipeBySlug(route.value) : undefined

  const [prevSlug, setPrevSlug] = useState(single?.slug ?? '')
  const [servings, setServings] = useState(single?.servings ?? 2)
  const [deselected, setDeselected] = useState<string[]>([])

  if (single && prevSlug !== single.slug) {
    setPrevSlug(single.slug)
    setServings(single.servings)
    setDeselected([])
  }

  if (route.value && single) {
    const ratio = servings / single.servings
    const matchedRows = single.ingredients
      .map((ing) => {
        const product = ing.productId ? productById(ing.productId) : undefined
        if (!product) return null
        const scaledQty = Math.round(ing.qty * ratio * 10) / 10
        const dv = defaultVariant(product)
        const packsNeeded =
          dv.baseUnit === 'g' && ing.unit === 'g'
            ? Math.max(1, Math.ceil(scaledQty / dv.baseQty))
            : dv.baseUnit === 'ml' && ing.unit === 'ml'
              ? Math.max(1, Math.ceil(scaledQty / dv.baseQty))
              : dv.baseUnit === 'piece' && ing.unit === 'pcs'
                ? Math.max(1, Math.ceil(scaledQty / dv.baseQty))
                : 1
        return { ing, product, scaledQty, dv, packsNeeded }
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))

    const selectedPacks = matchedRows.filter((r) => !deselected.includes(r.product.id))
    const estCost = selectedPacks.reduce((s, r) => s + r.dv.price * r.packsNeeded, 0)

    return (
      <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
        <div className="shell max-w-5xl">
          <a href={link('/recipes')} className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-botanical hover:underline">
            ← All Shoppable Recipes
          </a>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="eyebrow">
                Prep {single.prepMinutes} min · Cook {single.cookMinutes} min
              </p>
              <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold leading-[1.06] text-ink">
                {single.title}
              </h1>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{single.subtitle}</p>

              {/* Live Serving Adjuster */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-soft-surface p-4">
                <div>
                  <span className="eyebrow block">Adjust Servings</span>
                  <span className="text-[0.8rem] text-muted">Recalculates ingredient measures &amp; pack counts</span>
                </div>
                <div className="inline-flex items-center rounded-lg border border-line bg-pure-white">
                  <button
                    type="button"
                    aria-label="Decrease servings"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    className="flex h-10 w-10 items-center justify-center hover:text-botanical"
                  >
                    <Icon.Minus size={14} />
                  </button>
                  <span className="w-20 text-center font-bold tabular-nums text-ink">{servings} serves</span>
                  <button
                    type="button"
                    aria-label="Increase servings"
                    onClick={() => setServings((s) => Math.min(12, s + 1))}
                    className="flex h-10 w-10 items-center justify-center hover:text-botanical"
                  >
                    <Icon.Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <h2 className="font-display text-[1.45rem] font-bold text-ink">Preparation Method</h2>
                <ol className="space-y-3 text-[0.92rem] leading-relaxed text-muted">
                  {single.steps.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft-mint text-[0.74rem] font-bold text-botanical">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-line">
                <Picture
                  image={images[single.image]}
                  sizes="(max-width: 768px) 94vw, 520px"
                  className="block aspect-[4/3] w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>

              {/* Shop Matched Ingredients Card */}
              <div className="rounded-2xl border border-line bg-soft-surface p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[1.3rem] font-bold text-ink">Shop Ingredients</h2>
                  <span className="font-bold tabular-nums text-botanical">{money(estCost)}</span>
                </div>

                <p className="text-[0.76rem] text-muted">
                  Recipe quantities scale proportionally with servings; purchasable items round cleanly to standard pack sizes.
                </p>

                <ul className="space-y-2">
                  {single.ingredients.map((ing) => {
                    const row = matchedRows.find((r) => r.ing.label === ing.label)
                    const scaled = Math.round(ing.qty * ratio * 10) / 10
                    if (!row) {
                      return (
                        <li key={ing.label} className="rounded-lg border border-line bg-pure-white/70 px-3 py-2 text-[0.8rem] text-muted">
                          <span className="font-medium text-ink">
                            {scaled} {ing.unit} {ing.label}
                          </span>
                          <span className="block text-[0.72rem]">{ing.pantryNote ?? 'Already on kitchen shelf (no catalog item forced)'}</span>
                        </li>
                      )
                    }
                    const checked = !deselected.includes(row.product.id)
                    return (
                      <li key={row.product.id}>
                        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-line bg-pure-white px-3 py-2.5">
                          <span className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setDeselected((prev) =>
                                  prev.includes(row.product.id)
                                    ? prev.filter((x) => x !== row.product.id)
                                    : [...prev, row.product.id],
                                )
                              }
                              className="h-4 w-4 accent-botanical"
                            />
                            <span>
                              <span className="block text-[0.82rem] font-semibold text-ink">
                                {scaled} {ing.unit} → {row.product.name}
                              </span>
                              <span className="block text-[0.71rem] text-muted">
                                Pack: {row.dv.label} × {row.packsNeeded}
                              </span>
                            </span>
                          </span>
                          <span className="text-[0.8rem] font-bold tabular-nums text-ink">
                            {money(row.dv.price * row.packsNeeded)}
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>

                <button
                  type="button"
                  disabled={selectedPacks.length === 0}
                  onClick={() =>
                    addMany(
                      selectedPacks.map((r) => ({
                        product: r.product,
                        variant: r.dv.label,
                        qty: r.packsNeeded,
                      })),
                    )
                  }
                  className="btn-spring w-full rounded-xl bg-botanical py-3 text-[0.84rem] font-bold text-pure-white hover:bg-forest-deep disabled:opacity-45"
                >
                  Add {selectedPacks.length} Matched Ingredients ({money(estCost)})
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
      <div className="shell">
        <p className="eyebrow">Meals Mapped to Real Catalog Items</p>
        <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-ink">
          Recipes You Can Shop ({recipes.length})
        </h1>
        <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
          Eight everyday home recipes linked cleanly to weighable produce, pantry packs, dairy and bakery items. Zero invented nutritional claims.
        </p>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recipes.map((rec) => (
            <a
              key={rec.slug}
              href={link(`/recipes/${rec.slug}`)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-soft-surface transition-all hover:border-botanical"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Picture
                  image={images[rec.image]}
                  sizes="(max-width: 768px) 92vw, 340px"
                  className="block h-full w-full transition-transform duration-500 group-hover:scale-[1.04] [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.06em] text-botanical">
                    {rec.prepMinutes + rec.cookMinutes} min · Serves {rec.servings}
                  </p>
                  <h2 className="mt-1 font-display text-[1.28rem] font-bold text-ink">{rec.title}</h2>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{rec.subtitle}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-bold text-botanical">
                  <span>Open Recipe &amp; Scale</span>
                  <Icon.ArrowRight size={13} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
