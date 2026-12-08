import { useState } from 'react'
import {
  categories,
  defaultVariant,
  money,
  products,
  type AgeGroup,
  type CategorySlug,
  type PetSize,
} from '../data/catalog.ts'
import { editorialImage } from '../data/images.ts'
import { runPetFinder, type FinderCriteria } from '../lib/filters.ts'
import { link } from '../lib/router.ts'
import { useShop, type LocalPetProfile } from '../lib/shop.tsx'
import { Picture } from '../components/Picture.tsx'
import { ProductCard } from '../components/ProductCard.tsx'

const PHOTO_PRESETS: Array<{ slug: string; label: string; type: 'Dog' | 'Cat' }> = [
  { slug: 'ed-dogs-banner', label: 'Sunny Dog Portrait', type: 'Dog' },
  { slug: 'ed-moments', label: 'Park Buddy Dog', type: 'Dog' },
  { slug: 'ed-cats-banner', label: 'Window Lounging Cat', type: 'Cat' },
  { slug: 'ed-cat-corner', label: 'Perch Explorer Cat', type: 'Cat' },
]

/* ---------------------------------------------------------------- Local Pet Profile */

export function PetProfileView() {
  const { pets, activePet, addPet, updatePet, removePet, setActivePet } = useShop()
  const [name, setName] = useState('')
  const [type, setType] = useState<'Dog' | 'Cat'>('Dog')
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('Adult')
  const [size, setSize] = useState<PetSize>('Medium')
  const [favCat, setFavCat] = useState<CategorySlug | 'all'>('all')
  const [photoSlug, setPhotoSlug] = useState('ed-dogs-banner')
  const [editing, setEditing] = useState<LocalPetProfile | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    if (editing) {
      updatePet({
        id: editing.id,
        name: name.trim(),
        type,
        ageGroup,
        size,
        favoriteCategory: favCat,
        photoSlug,
      })
      setEditing(null)
    } else {
      addPet({
        name: name.trim(),
        type,
        ageGroup,
        size,
        favoriteCategory: favCat,
        photoSlug,
      })
    }
    setName('')
  }

  const startEdit = (p: LocalPetProfile) => {
    setEditing(p)
    setName(p.name)
    setType(p.type)
    setAgeGroup(p.ageGroup)
    setSize(p.size)
    setFavCat(p.favoriteCategory)
    setPhotoSlug(p.photoSlug)
  }

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell max-w-5xl">
        <div className="border-b border-line pb-6">
          <p className="eyebrow">Local Convenience Feature (Demo Only)</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,2.9rem)] font-bold text-deep-ink">Pet Profile</h1>
          <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
            Save basic shopping preferences for your dogs or cats inside this browser (`pawco:pets`). We never collect accounts, personal data or medical records.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Existing Pets */}
          <div className="space-y-4">
            <h2 className="font-display text-[1.35rem] font-bold text-deep-ink">Saved Companion Profiles</h2>
            {pets.length === 0 ? (
              <div className="rounded-2xl border border-line bg-soft-ivory p-6 text-[0.88rem] text-muted">
                No local pet profiles saved yet. Add one using the form.
              </div>
            ) : (
              pets.map((p) => {
                const isSelected = activePet?.id === p.id
                return (
                  <article
                    key={p.id}
                    className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 transition-colors ${
                      isSelected ? 'border-coral-ink bg-soft-peach/45' : 'border-line bg-soft-ivory'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-line">
                        <Picture
                          image={editorialImage(p.photoSlug, `${p.name} sample pet photo`)}
                          sizes="80px"
                          className="block h-full w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-display text-[1.15rem] font-bold text-deep-ink">
                          {p.name}{' '}
                          {isSelected && (
                            <span className="ml-1 rounded-full bg-butter px-2 py-0.5 text-[0.65rem] font-bold text-deep-ink">
                              Active
                            </span>
                          )}
                        </p>
                        <p className="text-[0.8rem] text-muted">
                          {p.type} · {p.size} size · {p.ageGroup}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {!isSelected && (
                        <button
                          type="button"
                          onClick={() => setActivePet(p.id)}
                          className="rounded-xl bg-deep-ink px-3 py-1.5 text-[0.74rem] font-semibold text-soft-ivory"
                        >
                          Switch Active
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => startEdit(p)}
                        className="rounded-xl border border-line bg-soft-ivory px-3 py-1.5 text-[0.74rem] font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => removePet(p.id)}
                        className="rounded-xl border border-line px-3 py-1.5 text-[0.74rem] text-muted hover:text-coral-ink"
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                )
              })
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={link('/dogs')}
                className="rounded-xl bg-soft-peach px-4 py-2.5 text-[0.8rem] font-bold text-deep-ink"
              >
                Shop for Dogs →
              </a>
              <a
                href={link('/cats')}
                className="rounded-xl bg-lavender/75 px-4 py-2.5 text-[0.8rem] font-bold text-deep-ink"
              >
                Shop for Cats →
              </a>
              <a
                href={link('/shop')}
                className="rounded-xl border border-line bg-soft-ivory px-4 py-2.5 text-[0.8rem] font-semibold text-deep-ink"
              >
                Open Shop Catalog
              </a>
            </div>
          </div>

          {/* Add / Edit Form */}
          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-line bg-soft-ivory p-6">
            <h2 className="font-display text-[1.3rem] font-bold text-deep-ink">
              {editing ? `Edit ${editing.name}` : 'Add Local Pet Profile'}
            </h2>

            <div>
              <label htmlFor="paw-prof-name" className="block text-[0.76rem] font-bold">
                Pet Name
              </label>
              <input
                id="paw-prof-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Milo or Nori"
                className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3.5 py-2.5 text-[0.86rem]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[0.76rem] font-bold">Species</p>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  {(['Dog', 'Cat'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setType(t)
                        setPhotoSlug(t === 'Dog' ? 'ed-dogs-banner' : 'ed-cats-banner')
                      }}
                      className={`rounded-xl border py-2 text-[0.8rem] font-semibold ${
                        type === t ? 'border-deep-ink bg-deep-ink text-soft-ivory' : 'border-line bg-warm-milk'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="paw-prof-age" className="block text-[0.76rem] font-bold">
                  Age Group
                </label>
                <select
                  id="paw-prof-age"
                  value={ageGroup}
                  onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.82rem]"
                >
                  {(['Puppy', 'Kitten', 'Adult', 'Senior'] as AgeGroup[]).map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="paw-prof-size" className="block text-[0.76rem] font-bold">
                  Size Category
                </label>
                <select
                  id="paw-prof-size"
                  value={size}
                  onChange={(e) => setSize(e.target.value as PetSize)}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.82rem]"
                >
                  {(['Small', 'Medium', 'Large'] as PetSize[]).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="paw-prof-fav" className="block text-[0.76rem] font-bold">
                  Favorite Category
                </label>
                <select
                  id="paw-prof-fav"
                  value={favCat}
                  onChange={(e) => setFavCat(e.target.value as CategorySlug | 'all')}
                  className="mt-1 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.82rem]"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <p className="text-[0.76rem] font-bold">Sample Avatar Photograph</p>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {PHOTO_PRESETS.filter((x) => x.type === type).map((x) => (
                  <button
                    key={x.slug}
                    type="button"
                    onClick={() => setPhotoSlug(x.slug)}
                    className={`overflow-hidden rounded-xl border ${
                      photoSlug === x.slug ? 'border-coral-ink ring-2 ring-coral/40' : 'border-line opacity-75'
                    }`}
                  >
                    <Picture
                      image={editorialImage(x.slug, x.label)}
                      sizes="96px"
                      className="block aspect-square w-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="btn-spring flex-1 rounded-xl bg-deep-ink py-3 text-[0.82rem] font-bold text-soft-ivory hover:bg-coral-ink"
              >
                {editing ? 'Save Profile Changes' : 'Save Local Pet Profile'}
              </button>
              {editing && (
                <button
                  type="button"
                  onClick={() => {
                    setEditing(null)
                    setName('')
                  }}
                  className="rounded-xl border border-line px-4 text-[0.8rem]"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Guided Pet Finder */

export function PetFinderView() {
  const { activePet, add, toggleWishlist, isWishlisted } = useShop()
  const [criteria, setCriteria] = useState<FinderCriteria>(() => ({
    pet: activePet?.type ?? 'Dog',
    goal: 'all',
    age: activePet?.ageGroup ?? 'Adult',
    size: activePet?.size ?? 'Medium',
    budgetMax: 5000,
  }))

  const matches = runPetFinder(products, criteria)

  const resetFinder = () =>
    setCriteria({ pet: 'Dog', goal: 'all', age: 'all', size: 'all', budgetMax: 6000 })

  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell">
        <div className="border-b border-line pb-6">
          <p className="eyebrow">Rule-Based Product Discovery (Non-Medical)</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-deep-ink">
            Find something they&rsquo;ll love.
          </h1>
          <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
            Select simple lifestyle preferences below to filter matching catalog items using straightforward category and size tags—zero veterinary advice or AI claims.
          </p>
        </div>

        {/* Guided Questions */}
        <div className="mt-8 grid gap-4 rounded-3xl border border-line bg-soft-ivory p-6 md:grid-cols-5">
          <div>
            <p className="text-[0.74rem] font-bold uppercase tracking-[0.06em] text-muted">1. Dog or Cat?</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['Dog', 'Cat'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setCriteria((c) => ({ ...c, pet: t }))}
                  className={`rounded-xl border py-2 text-[0.8rem] font-semibold ${
                    criteria.pet === t ? 'border-deep-ink bg-deep-ink text-soft-ivory' : 'border-line bg-warm-milk'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="pf-goal" className="block text-[0.74rem] font-bold uppercase tracking-[0.06em] text-muted">
              2. Shopping Focus
            </label>
            <select
              id="pf-goal"
              value={criteria.goal}
              onChange={(e) => setCriteria((c) => ({ ...c, goal: e.target.value as FinderCriteria['goal'] }))}
              className="mt-2 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.8rem] font-semibold"
            >
              <option value="all">Everyday Essentials (All)</option>
              <option value="food-treats">Food &amp; Treats</option>
              <option value="play">Toys &amp; Playtime</option>
              <option value="comfort">Beds, Home &amp; Comfort</option>
              <option value="walk-travel">Walk &amp; Travel Gear</option>
              <option value="grooming">Grooming &amp; Cleanups</option>
            </select>
          </div>

          <div>
            <label htmlFor="pf-age" className="block text-[0.74rem] font-bold uppercase tracking-[0.06em] text-muted">
              3. Age Stage Tag
            </label>
            <select
              id="pf-age"
              value={criteria.age}
              onChange={(e) => setCriteria((c) => ({ ...c, age: e.target.value as AgeGroup | 'all' }))}
              className="mt-2 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.8rem] font-semibold"
            >
              <option value="all">Any Age Group</option>
              <option value="Puppy">Puppy</option>
              <option value="Kitten">Kitten</option>
              <option value="Adult">Adult</option>
              <option value="Senior">Senior</option>
            </select>
          </div>

          <div>
            <label htmlFor="pf-size" className="block text-[0.74rem] font-bold uppercase tracking-[0.06em] text-muted">
              4. General Size
            </label>
            <select
              id="pf-size"
              value={criteria.size}
              onChange={(e) => setCriteria((c) => ({ ...c, size: e.target.value as PetSize | 'all' }))}
              className="mt-2 w-full rounded-xl border border-line bg-warm-milk px-3 py-2 text-[0.8rem] font-semibold"
            >
              <option value="all">All Sizes</option>
              <option value="Small">Small Pets</option>
              <option value="Medium">Medium Pets</option>
              <option value="Large">Large Pets</option>
            </select>
          </div>

          <div>
            <label htmlFor="pf-budget" className="block text-[0.74rem] font-bold uppercase tracking-[0.06em] text-muted">
              5. Max Demo Price: {money(criteria.budgetMax)}
            </label>
            <input
              id="pf-budget"
              type="range"
              min={800}
              max={10000}
              step={400}
              value={criteria.budgetMax}
              onChange={(e) => setCriteria((c) => ({ ...c, budgetMax: Number(e.target.value) }))}
              className="mt-3.5 w-full accent-coral-ink"
            />
            <button type="button" onClick={resetFinder} className="mt-1.5 text-[0.72rem] font-semibold text-coral-ink underline">
              Restart Finder
            </button>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-8">
          <p className="text-[0.88rem] text-muted">
            Matched <strong className="text-deep-ink">{matches.length}</strong> sample catalog suggestions for{' '}
            <strong>{criteria.pet}s</strong>:
          </p>

          {matches.length === 0 ? (
            <div className="mt-5 rounded-3xl border border-line bg-soft-ivory p-8 text-center">
              <p className="font-display text-[1.35rem] font-bold">No items matched that narrow budget/size filter.</p>
              <button
                type="button"
                onClick={resetFinder}
                className="mt-4 rounded-xl bg-deep-ink px-5 py-2.5 text-[0.8rem] font-bold text-soft-ivory"
              >
                Reset Preferences
              </button>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {matches.map(({ product, reasons }) => {
                const dv = defaultVariant(product)
                const saved = isWishlisted(product.id)
                return (
                  <div key={product.id} className="flex flex-col gap-2">
                    <ProductCard product={product} />
                    <div className="rounded-xl border border-line bg-soft-ivory px-3.5 py-2.5 text-[0.72rem] text-muted">
                      <p className="font-semibold text-deep-ink">Why it matched:</p>
                      <p className="mt-0.5">{reasons.slice(0, 2).join(' · ')}</p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => add(product, dv.label, 1)}
                          className="font-bold text-coral-ink hover:underline"
                        >
                          Quick Add
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product, dv.label)}
                          className="font-medium hover:text-deep-ink"
                        >
                          {saved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

/* ---------------------------------------------------------------- Measurement Size Guide */

export function SizeGuideView() {
  return (
    <main id="main-content" className="border-b border-line bg-warm-milk py-10 md:py-14">
      <div className="shell max-w-5xl space-y-10">
        <div className="border-b border-line pb-6">
          <p className="eyebrow">Sizing &amp; Fit Reference</p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4vw,3rem)] font-bold text-deep-ink">
            PAW &amp; CO. Measurement Size Guide
          </h1>
          <p className="mt-2 max-w-2xl text-[0.94rem] text-muted">
            Because body shape, fur thickness and ribcage depth vary widely within every breed, always measure your dog or cat directly with a soft tape rather than picking solely by breed name.
          </p>
        </div>

        {/* Measurement Diagram Explainer SVG (explicitly allowed per §15 for measurement explanation only) */}
        <section className="grid items-center gap-8 rounded-3xl border border-line bg-soft-ivory p-6 md:grid-cols-[0.9fr_1.1fr] md:p-8">
          <div className="rounded-2xl border border-line bg-warm-milk p-5">
            <svg viewBox="0 0 360 190" className="h-auto w-full" role="img" aria-label="Diagram showing collar neck line (A), widest chest girth line (B), and bed nose-to-tail length (C)">
              <rect x="10" y="10" width="340" height="170" rx="16" fill="#FFFDF9" stroke="#E9E5DE" />
              {/* Schematic outline */}
              <path d="M90 120 Q110 70 165 75 L235 75 Q270 75 275 110 L275 145 L252 145 L252 120 L132 120 L132 145 L110 145 L110 120 Z" fill="#E9DCCB" stroke="#262C2A" strokeWidth="2" />
              <circle cx="98" cy="70" r="24" fill="#E9DCCB" stroke="#262C2A" strokeWidth="2" />
              {/* A Neck */}
              <line x1="115" y1="58" x2="145" y2="95" stroke="#A94433" strokeWidth="3" strokeDasharray="4 3" />
              <circle cx="136" cy="54" r="11" fill="#EE8877" />
              <text x="136" y="58" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#262C2A">A</text>
              {/* B Chest */}
              <line x1="178" y1="70" x2="178" y2="124" stroke="#5D4F78" strokeWidth="3" />
              <circle cx="178" cy="48" r="11" fill="#DCD2E9" />
              <text x="178" y="52" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#262C2A">B</text>
              {/* C Length */}
              <line x1="74" y1="162" x2="280" y2="162" stroke="#465B3E" strokeWidth="2.5" />
              <circle cx="178" cy="162" r="11" fill="#849B79" />
              <text x="178" y="166" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFDF9">C</text>
            </svg>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-[1.45rem] font-bold text-deep-ink">How to take three quick measurements</h2>
            <ul className="space-y-3 text-[0.88rem] text-deep-ink/90">
              <li>
                <strong className="text-coral-ink">A — Neck (Collars):</strong> Wrap tape around the mid-neck where collars rest and slide two flat fingers comfortably beneath before reading the centimeters.
              </li>
              <li>
                <strong className="text-lilac-ink">B — Ribcage Chest (Harnesses):</strong> Measure all the way around the widest trunk section right behind the front legs while your pet stands calmly.
              </li>
              <li>
                <strong className="text-meadow-ink">C — Lying Length (Beds &amp; Carriers):</strong> Measure from nose tip to tail base while curled or stretched, adding 15 cm for relaxed bolster beds or carriers.
              </li>
            </ul>
          </div>
        </section>

        {/* Reference Tables */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-soft-ivory p-6">
            <p className="eyebrow">Collars &amp; Harnesses (Sample Ranges)</p>
            <h3 className="mt-1 font-display text-[1.25rem] font-bold">SOFT STEP &amp; TRAIL BUDDY</h3>
            <table className="mt-4 w-full text-left text-[0.82rem] tabular-nums">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2">Size</th>
                  <th className="py-2">Collar Neck</th>
                  <th className="py-2">Harness Chest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="py-2.5 font-bold">Small</td>
                  <td>25–35 cm (Cat: 19–29 cm)</td>
                  <td>35–48 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold">Medium</td>
                  <td>34–48 cm</td>
                  <td>46–64 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold">Large</td>
                  <td>45–62 cm</td>
                  <td>62–86 cm</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-3xl border border-line bg-soft-ivory p-6">
            <p className="eyebrow">Beds &amp; Carriers (Outer Dimensions)</p>
            <h3 className="mt-1 font-display text-[1.25rem] font-bold">CLOUD NEST &amp; GO TOGETHER</h3>
            <table className="mt-4 w-full text-left text-[0.82rem] tabular-nums">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2">Item &amp; Variant</th>
                  <th className="py-2">Outer Size (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="py-2.5 font-bold">CLOUD NEST S / M / L</td>
                  <td>55 cm / 75 cm / 95 cm Ø</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold">PAW REST Cushion M / L</td>
                  <td>80×55 cm / 105×70 cm</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold">GO TOGETHER Carrier</td>
                  <td>43×26×28 cm (48 cm Wide Fit)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
