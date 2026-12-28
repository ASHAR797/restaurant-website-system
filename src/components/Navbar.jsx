import { useState } from 'react'
import site from '../data/site.json'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
<header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm text-diner-ink border-b border-diner-border">
      <div className="max-w-[1200px] mx-auto px-standard md:px-component h-16 md:h-20 flex items-center justify-between gap-standard md:gap-component">
        <a href="#top" className="font-headline text-headline-sm md:text-headline-md font-medium text-diner-ink whitespace-nowrap rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diner-primary">
          {site.logo ? <img src={site.logo} alt={site.name} className="h-10"  /> : site.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-component-lg">
          {site.nav.map((link) => (
<a key={link.href} href={link.href} className="font-body text-body-md text-diner-muted hover:text-diner-primary transition-colors duration-state-change">{link.label}</a>
))}
        </nav>

        <div className="flex items-center gap-compact md:gap-standard min-w-0">
          <a href={`tel:${site.phoneLink}`} className="hidden lg:inline-flex font-label text-label-lg text-diner-muted hover:text-diner-ink tabular-nums whitespace-nowrap">
            {site.phone}
          </a>
          <a href={`tel:${site.phoneLink}`} className="inline-flex items-center justify-center px-standard md:px-component min-h-[44px] rounded-sm bg-diner-primary text-on-diner-primary font-label text-label-lg hover:bg-diner-primary-hover shadow-[0_2px_6px_rgba(38,35,32,0.12)] transition-colors duration-state-change whitespace-nowrap">
            {site.orderLabel}
          </a>
          <button id="diner-desktop-menu-btn" type="button" aria-expanded={open} onClick={() => setOpen(!open)} aria-controls="diner-desktop-mobile-drawer" aria-label="Toggle navigation menu" className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-diner-border bg-diner-ground text-diner-ink hover:border-diner-navy transition-colors duration-state-change">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      {open && (
<nav id="diner-desktop-mobile-drawer" aria-label="Mobile navigation" className="md:hidden border-t border-diner-border bg-surface px-standard py-standard flex flex-col gap-compact">
        {site.nav.map((link) => (
<a key={link.href} href={link.href} onClick={() => setOpen(false)} className="diner-mobile-nav-link min-h-[44px] flex items-center font-body text-body-md text-diner-ink border-b border-diner-border">{link.label}</a>
))}
      </nav>
)}
    </header>
    </>
  )
}
