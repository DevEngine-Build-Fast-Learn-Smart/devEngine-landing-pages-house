import { site } from '../data/site.ts'
import { LicenceNotice } from './LicenceNotice.tsx'

export function SiteFooter() {
  return (
    <footer className="border-t border-line pt-10 text-sm text-muted">
      <LicenceNotice />
      <div className="shell mt-10 flex flex-col gap-3 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.legal.copyrightYear} {site.legal.owner}. All Rights Reserved.
        </p>
        <a href="#top" className="hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
