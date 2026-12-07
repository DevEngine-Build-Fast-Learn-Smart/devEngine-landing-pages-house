import { useState } from 'react'
import { defaultVariant, money, productById, products, variantOf } from '../data/catalog.ts'
import { collectionBySlug, collections, weeklyBaskets } from '../data/content.ts'
import { Icon } from '../components/Icon.tsx'
import { ProductCard } from '../components/ProductCard.tsx'
import { link, useRoute } from '../lib/router.ts'
import { nextListUid, type ShoppingListEntry, useShop } from '../lib/shop.tsx'

export function CollectionsView() {
  const route = useRoute()
  const active = route.value ? collectionBySlug(route.value) : collections[0]
  if (!active) return null
  const items = active.productIds.map((id) => productById(id)).filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
      <div className="shell">
        <p className="eyebrow">Curated Grocery Edit</p>
        <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-ink">{active.name}</h1>
        <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">{active.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {collections.map((c) => (
            <a
              key={c.slug}
              href={link(`/collections/${c.slug}`)}
              className={`rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold ${
                c.slug === active.slug
                  ? 'border-botanical bg-botanical text-pure-white'
                  : 'border-line bg-soft-surface text-ink hover:border-botanical'
              }`}
            >
              {c.name}
            </a>
          ))}
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </main>
  )
}

export function WeeklyShopView() {
  const { addMany } = useShop()
  const [selectedId, setSelectedId] = useState(weeklyBaskets[0].id)
  const basket = weeklyBaskets.find((b) => b.id === selectedId) ?? weeklyBaskets[0]

  const [qtyMap, setQtyMap] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {}
    weeklyBaskets.forEach((b) => b.items.forEach((i) => (init[`${b.id}:${i.productId}`] = i.qty)))
    return init
  })

  const [removedMap, setRemovedMap] = useState<Record<string, boolean>>({})

  const activeLines = basket.items
    .filter((i) => !removedMap[`${basket.id}:${i.productId}`])
    .map((i) => {
      const p = productById(i.productId)
      if (!p) return null
      const qty = qtyMap[`${basket.id}:${i.productId}`] ?? i.qty
      const dv = defaultVariant(p)
      return { p, qty, dv }
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  const total = activeLines.reduce((s, row) => s + row.dv.price * row.qty, 0)

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
      <div className="shell">
        <p className="eyebrow">Household Planning</p>
        <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-ink">
          Get your week sorted.
        </h1>
        <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
          Choose any starter weekly grocery basket, adjust quantities or remove items already in your fridge, then add everything at once.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {weeklyBaskets.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`rounded-full border px-4 py-2 text-[0.8rem] font-semibold ${
                b.id === basket.id
                  ? 'border-botanical bg-botanical text-pure-white'
                  : 'border-line bg-soft-surface text-ink hover:border-botanical'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="divide-y divide-line rounded-2xl border border-line bg-soft-surface px-5">
            {basket.items.map((item) => {
              const key = `${basket.id}:${item.productId}`
              const p = productById(item.productId)
              if (!p || removedMap[key]) return null
              const qty = qtyMap[key] ?? item.qty
              const dv = defaultVariant(p)
              return (
                <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="min-w-[12rem] flex-1">
                    <a href={link(`/product/${p.slug}`)} className="font-semibold text-ink hover:text-botanical">
                      {p.name}
                    </a>
                    <p className="text-[0.76rem] text-muted">
                      {dv.label} · {dv.unitRate}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center rounded-lg border border-line bg-pure-white">
                      <button
                        type="button"
                        aria-label={`Decrease ${p.name}`}
                        onClick={() => setQtyMap((prev) => ({ ...prev, [key]: Math.max(1, qty - 1) }))}
                        className="flex h-8 w-8 items-center justify-center"
                      >
                        <Icon.Minus size={12} />
                      </button>
                      <span className="w-7 text-center text-[0.82rem] font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${p.name}`}
                        onClick={() => setQtyMap((prev) => ({ ...prev, [key]: qty + 1 }))}
                        className="flex h-8 w-8 items-center justify-center"
                      >
                        <Icon.Plus size={12} />
                      </button>
                    </div>
                    <span className="w-20 text-right font-bold tabular-nums text-ink">{money(dv.price * qty)}</span>
                    <button
                      type="button"
                      onClick={() => setRemovedMap((prev) => ({ ...prev, [key]: true }))}
                      className="text-[0.74rem] text-muted underline underline-offset-4 hover:text-coral-ink"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <aside className="h-fit space-y-4 rounded-2xl border border-line bg-cream p-6">
            <p className="eyebrow">Selected Weekly Plan</p>
            <h2 className="font-display text-[1.45rem] font-bold text-ink">{basket.name}</h2>
            <p className="text-[0.84rem] text-muted">{basket.subtitle}</p>

            <div className="border-t border-line pt-4">
              <div className="flex justify-between text-[0.88rem] text-muted">
                <span>Items included</span>
                <span className="font-bold text-ink">{activeLines.length}</span>
              </div>
              <div className="mt-1.5 flex justify-between text-[1.15rem] font-bold text-ink">
                <span>Sample Basket Total</span>
                <span className="tabular-nums">{money(total)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={activeLines.length === 0}
              onClick={() =>
                addMany(activeLines.map((row) => ({ product: row.p, variant: row.dv.label, qty: row.qty })))
              }
              className="btn-spring w-full rounded-xl bg-botanical py-3 text-[0.84rem] font-bold text-pure-white hover:bg-forest-deep disabled:opacity-45"
            >
              Add All ({activeLines.length} Items) to Basket
            </button>

            <button
              type="button"
              onClick={() => setRemovedMap({})}
              className="w-full rounded-xl border border-line bg-pure-white py-2.5 text-[0.78rem] font-semibold text-ink"
            >
              Restore Removed Items
            </button>
          </aside>
        </div>
      </div>
    </main>
  )
}

const LIST_TEMPLATES: Record<string, string[]> = {
  'Weekly Groceries': ['everyday-rice', 'red-lentils', 'cooking-oil', 'farm-eggs', 'pasteurized-milk', 'fresh-tomatoes'],
  Breakfast: ['daily-loaf', 'salted-butter', 'farm-eggs', 'fresh-bananas', 'ground-coffee'],
  'Pantry Restock': ['aromatic-rice', 'all-purpose-flour', 'white-sugar', 'chickpeas'],
  'Weekend Cooking': ['chicken-breast', 'aromatic-rice', 'fresh-carrots', 'red-onions'],
  'Household Essentials': ['dish-care', 'laundry-fresh', 'soft-tissue', 'hand-wash'],
}

export function ShoppingListView() {
  const {
    shoppingList,
    addListItem,
    toggleListItem,
    setListQty,
    setListVariant,
    removeListItem,
    clearCompletedList,
    replaceShoppingList,
    addUncheckedListToBag,
  } = useShop()

  const [manualText, setManualText] = useState('')
  const [selectedCatalogId, setSelectedCatalogId] = useState(products[0].id)

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!manualText.trim()) return
    addListItem(manualText)
    setManualText('')
  }

  const applyTemplate = (name: string) => {
    const ids = LIST_TEMPLATES[name] ?? []
    const entries: ShoppingListEntry[] = ids
      .map((id) => productById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map((p) => ({
        uid: nextListUid(),
        name: p.name,
        productId: p.id,
        variant: defaultVariant(p).label,
        qty: 1,
        done: false,
      }))
    replaceShoppingList(entries)
  }

  return (
    <main id="main-content" className="border-b border-line bg-pure-white py-10 md:py-14">
      <div className="shell max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Connected Catalog Checklist</p>
            <h1 className="mt-1.5 font-display text-[clamp(2rem,4vw,2.95rem)] font-bold text-ink">
              Personal Shopping List
            </h1>
            <p className="mt-2 text-[0.92rem] text-muted">
              Tick off pantry items, switch pack weights, or send all unchecked items straight into your basket. Saved in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={addUncheckedListToBag}
            className="btn-spring rounded-xl bg-botanical px-5 py-3 text-[0.82rem] font-bold text-pure-white hover:bg-forest-deep"
          >
            Add Unchecked Items to Basket
          </button>
        </div>

        {/* Starter Templates */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-[0.76rem] font-bold text-muted">Load template:</span>
          {Object.keys(LIST_TEMPLATES).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => applyTemplate(name)}
              className="rounded-full border border-line bg-soft-surface px-3.5 py-1 text-[0.76rem] font-semibold text-ink hover:border-botanical"
            >
              {name}
            </button>
          ))}
        </div>

        {/* Add Forms */}
        <div className="mt-6 grid gap-3 rounded-2xl border border-line bg-soft-surface p-4 md:grid-cols-2">
          <div className="flex gap-2">
            <select
              aria-label="Pick catalog grocery item"
              value={selectedCatalogId}
              onChange={(e) => setSelectedCatalogId(e.target.value)}
              className="min-w-0 flex-1 rounded-xl border border-line bg-pure-white px-3 py-2 text-[0.84rem] text-ink"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({defaultVariant(p).label})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                const p = productById(selectedCatalogId)
                if (p) addListItem(p.name, p.id, defaultVariant(p).label)
              }}
              className="shrink-0 rounded-xl bg-botanical px-4 py-2 text-[0.8rem] font-semibold text-pure-white"
            >
              + Add Item
            </button>
          </div>

          <form onSubmit={handleManualAdd} className="flex gap-2">
            <input
              type="text"
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Or type custom kitchen note..."
              className="min-w-0 flex-1 rounded-xl border border-line bg-pure-white px-3.5 py-2 text-[0.84rem] text-ink"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl border border-line bg-pure-white px-4 py-2 text-[0.8rem] font-semibold text-ink hover:border-botanical"
            >
              Add Note
            </button>
          </form>
        </div>

        {/* Active Checklist */}
        {shoppingList.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-line bg-soft-surface p-10 text-center">
            <p className="font-display text-[1.4rem] font-bold text-ink">Your shopping list is empty.</p>
            <p className="mt-1.5 text-[0.86rem] text-muted">Pick a starter list template or add items from the catalog above.</p>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            <ul className="divide-y divide-line rounded-2xl border border-line bg-pure-white px-5">
              {shoppingList.map((entry) => {
                const prod = entry.productId ? productById(entry.productId) : undefined
                return (
                  <li key={entry.uid} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={entry.done}
                        onChange={() => toggleListItem(entry.uid)}
                        className="h-4.5 w-4.5 accent-botanical"
                      />
                      <span className={entry.done ? 'line-through text-muted' : 'font-semibold text-ink'}>
                        {entry.name}
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {prod ? (
                        <select
                          aria-label={`Pack size for ${entry.name}`}
                          value={entry.variant}
                          onChange={(e) => setListVariant(entry.uid, e.target.value)}
                          className="rounded-lg border border-line bg-soft-surface px-2.5 py-1 text-[0.76rem] font-medium text-ink"
                        >
                          {prod.variants.map((v) => (
                            <option key={v.label} value={v.label}>
                              {v.label} · {money(v.price)}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-[0.75rem] text-muted">Custom note</span>
                      )}

                      <div className="inline-flex items-center rounded-lg border border-line bg-soft-surface">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setListQty(entry.uid, entry.qty - 1)}
                          className="flex h-7 w-7 items-center justify-center"
                        >
                          <Icon.Minus size={11} />
                        </button>
                        <span className="w-6 text-center text-[0.78rem] font-bold tabular-nums">{entry.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setListQty(entry.uid, entry.qty + 1)}
                          className="flex h-7 w-7 items-center justify-center"
                        >
                          <Icon.Plus size={11} />
                        </button>
                      </div>

                      {prod && (
                        <span className="w-16 text-right text-[0.82rem] font-bold tabular-nums text-ink">
                          {money(variantOf(prod, entry.variant).price * entry.qty)}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => removeListItem(entry.uid)}
                        className="text-[0.74rem] text-muted hover:text-coral-ink"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={clearCompletedList}
                className="text-[0.78rem] font-semibold text-muted underline underline-offset-4 hover:text-ink"
              >
                Clear Completed Items
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
