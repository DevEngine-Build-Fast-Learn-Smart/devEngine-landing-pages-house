import { Heading } from '../components/ui/Heading.tsx'
import { CupIcon, GlassIcon, Lozenge } from '../components/ui/Icons.tsx'
import { Picture } from '../components/ui/Picture.tsx'
import { journey } from '../data/dishes.ts'
import { ingredients, kitchenPrinciples, pairingStyles } from '../data/experiences.ts'
import { images } from '../data/images.ts'
import { cssVars } from '../lib/style.ts'

export function Ingredients() {
  return (
    <section id="ingredients" aria-labelledby="ingredients-title" className="section grain">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Heading
              id="ingredients-title"
              eyebrow="Ingredients"
              title={
                <>
                  Every ingredient <em>has a story.</em>
                </>
              }
            />
          </div>
          <p className="muted lg:col-span-5 lg:pb-2" data-reveal="">
            We cook with what the season offers and let each ingredient keep its character. Our role is to listen, refine and then step
            aside.
          </p>
        </div>
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {ingredients.map((ing, i) => (
            <li key={ing.title} className={i === 1 ? 'md:mt-16' : ''} data-reveal="" style={cssVars({ '--reveal-delay': i })}>
              <div className={`frame zoom aspect-[4/5] ${i === 1 ? 'arch' : ''}`}>
                <Picture image={ing.image} sizes="(min-width: 768px) 30vw, 92vw" />
              </div>
              <p className="mono mt-6 text-[0.75rem] text-copper-ink">0{i + 1}</p>
              <h3 className="display d-sm mt-2">{ing.title}</h3>
              <p className="muted mt-3 max-w-sm">{ing.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Kitchen() {
  return (
    <section id="kitchen" aria-labelledby="kitchen-title" className="section on-dark relative overflow-hidden bg-charcoal">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <div className="frame aspect-[4/5] w-[88%] sm:aspect-[5/6]" data-reveal="mask">
            <Picture image={images.kitchenFlame} sizes="(min-width: 1024px) 40vw, 80vw" />
          </div>
          <div className="frame absolute right-0 bottom-[-2.5rem] aspect-[3/4] w-[44%] border-[6px] border-charcoal" data-reveal="" style={cssVars({ '--reveal-delay': 2 })}>
            <Picture image={images.kitchenPass} sizes="(min-width: 1024px) 20vw, 40vw" />
          </div>
        </div>
        <div className="pt-6 lg:col-span-6 lg:col-start-7 lg:pt-0 xl:col-span-5 xl:col-start-8">
          <Heading
            id="kitchen-title"
            eyebrow="The SAVORÉ Kitchen"
            title={
              <>
                Creativity begins <em className="text-gold">with curiosity.</em>
              </>
            }
            intro="The kitchen is a place of quiet focus. Ideas are tested, tasted and refined until each plate feels inevitable — never complicated for its own sake."
          />
          <ol className="mt-10 grid gap-6">
            {kitchenPrinciples.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_minmax(0,1fr)] border-t border-line-dark pt-5" data-reveal="" style={cssVars({ '--reveal-delay': i + 2 })}>
                <span className="mono text-[0.8125rem] text-gold">0{i + 1}</span>
                <div>
                  <h3 className="display text-[1.5rem]">{p.title}</h3>
                  <p className="muted mt-1.5">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Pairings() {
  const styles = [
    { ...pairingStyles.cellar, key: 'cellar', icon: <GlassIcon />, label: 'With wine' },
    { ...pairingStyles.garden, key: 'garden', icon: <CupIcon />, label: 'Non-alcoholic' },
  ] as const
  return (
    <section id="pairings" aria-labelledby="pairings-title" className="section bg-cream">
      <div className="wrap">
        <Heading
          id="pairings-title"
          eyebrow="Beverage Pairings"
          align="center"
          title={
            <>
              Thoughtfully paired. <em>Beautifully balanced.</em>
            </>
          }
          intro="Two pairings, composed with equal care. Choose the cellar or the garden — each follows the tasting journey course by course."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {styles.map((s, i) => (
            <article key={s.key} className="card-light grid overflow-hidden sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" data-reveal="" style={cssVars({ '--reveal-delay': i })}>
              <div className="frame aspect-[16/10] rounded-none sm:aspect-auto sm:h-full">
                <Picture image={s.image} sizes="(min-width: 768px) 22vw, 92vw" />
              </div>
              <div className="p-6 sm:p-7">
                <p className="demo-note">
                  {s.icon} {s.label}
                </p>
                <h3 className="display d-sm mt-3">{s.title}</h3>
                <p className="muted mt-3 text-[0.9375rem]">{s.text}</p>
                <ul className="mt-5 grid gap-2 text-[0.875rem]">
                  {s.notes.map((n) => (
                    <li key={n} className="flex items-center gap-2.5">
                      <Lozenge size={6} className="shrink-0 text-copper" /> {n}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="card-light mt-6 overflow-hidden" data-reveal="">
          <table className="w-full border-collapse text-left text-[0.9375rem]">
            <caption className="border-b border-line px-5 py-4 text-left sm:px-7">
              <span className="eyebrow plain">Course by course</span>
              <span className="muted ml-3 text-[0.8125rem]">Illustrative pairing notes for the SAVORÉ Journey</span>
            </caption>
            <thead className="sr-only sm:not-sr-only">
              <tr className="text-[0.6875rem] tracking-[0.14em] text-muted uppercase">
                <th scope="col" className="px-5 py-3 font-semibold sm:px-7">
                  Course
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Cellar
                </th>
                <th scope="col" className="px-5 py-3 font-semibold sm:pr-7">
                  Garden (non-alcoholic)
                </th>
              </tr>
            </thead>
            <tbody>
              {journey.map((c) => (
                <tr key={c.number} className="grid border-t border-line px-5 py-4 sm:table-row sm:px-0 sm:py-0">
                  <th scope="row" className="font-medium sm:px-7 sm:py-3.5">
                    <span className="mono mr-3 text-[0.75rem] text-copper-ink">{c.number}</span>
                    {c.name}
                  </th>
                  <td className="mt-2 flex items-center gap-2 sm:mt-0 sm:table-cell sm:px-5 sm:py-3.5">
                    <GlassIcon size={14} className="shrink-0 text-copper-ink sm:hidden" />
                    <span className="sr-only sm:hidden">Cellar: </span>
                    {c.pairing.cellar}
                  </td>
                  <td className="mt-1 flex items-center gap-2 sm:mt-0 sm:table-cell sm:px-5 sm:py-3.5 sm:pr-7">
                    <CupIcon size={14} className="shrink-0 text-copper-ink sm:hidden" />
                    <span className="sr-only sm:hidden">Garden, non-alcoholic: </span>
                    {c.pairing.garden}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted mt-5 text-center text-[0.8125rem]">Pairings are illustrative. This concept does not sell, ship or serve beverages.</p>
      </div>
    </section>
  )
}
