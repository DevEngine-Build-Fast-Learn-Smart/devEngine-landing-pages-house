import { categoryLabels, filterCategories } from '../../data/collections.ts'
import { scrollToSection } from '../../lib/scroll.ts'
import { cssVars } from '../../lib/style.ts'
import { useStore, type Panel } from '../../state/store.tsx'
import { Drawer } from '../ui/Drawer.tsx'

export function MobileMenu() {
  const { panel, openPanel, showCategory, wishlist } = useStore()
  const later = (fn: () => void) => {
    openPanel(null)
    window.setTimeout(fn, 360)
  }
  const switchTo = (next: Panel) => later(() => openPanel(next))

  return (
    <Drawer open={panel === 'menu'} onClose={() => openPanel(null)} title="Menu" variant="left">
      <nav aria-label="Mobile" className="px-5 py-6 sm:px-7">
        <p className="caps text-muted">Shop</p>
        <ul className="mt-3">
          {filterCategories.map((id, i) => (
            <li key={id} className="menu-item border-b border-stone" style={cssVars({ '--i': i })}>
              <button type="button" className="font-display flex min-h-13 w-full items-center py-3 text-left text-[1.6rem] leading-none" onClick={() => later(() => showCategory(id))}>
                {categoryLabels[id]}
              </button>
            </li>
          ))}
        </ul>
        <ul className="menu-item mt-8 grid gap-1" style={cssVars({ '--i': 9 })}>
          {[
            { label: 'The Form Study — Campaign', id: 'campaign' },
            { label: 'Lookbook', id: 'lookbook' },
            { label: 'Journal', id: 'journal' },
            { label: 'Client care', id: 'client-care' },
          ].map((link) => (
            <li key={link.id}>
              <button type="button" className="caps min-h-11 w-full text-left" onClick={() => later(() => scrollToSection(link.id))}>
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button type="button" className="caps min-h-11 w-full text-left" onClick={() => switchTo('wishlist')}>
              Wishlist ({wishlist.length})
            </button>
          </li>
          <li>
            <button type="button" className="caps min-h-11 w-full text-left" onClick={() => switchTo('account')}>
              Account
            </button>
          </li>
        </ul>
      </nav>
    </Drawer>
  )
}
