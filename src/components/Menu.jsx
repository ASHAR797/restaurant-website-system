import { useState } from 'react'
import menu from '../data/menu.json'

export default function Menu() {
  const [tab, setTab] = useState('All')
  const tabs = ['All', ...menu.categories.map((c) => c.name)]
  const items = menu.categories.filter((c) => tab === 'All' || c.name === tab).flatMap((c) => c.items)
  return (
    <>
<section id="menu" className="max-w-[1200px] mx-auto px-standard md:px-component py-section-md md:py-section-lg border-t border-diner-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-component pb-component border-b border-diner-border">
          <div className="flex flex-col gap-compact">
            <span className="font-label text-label-md uppercase tracking-widest text-diner-primary">{menu.label}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-diner-ink">{menu.title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-compact" role="tablist" aria-label="Menu categories">
            {tabs.map((name) => (
<button key={name} type="button" role="tab" aria-selected={name === tab} onClick={() => setTab(name)} className={name === tab ? 'diner-tab min-h-[44px] px-standard rounded-full bg-diner-primary text-on-diner-primary font-label text-label-lg transition-colors duration-state-change' : 'diner-tab min-h-[44px] px-standard rounded-full bg-surface border border-diner-border text-diner-ink font-label text-label-lg hover:border-diner-navy transition-colors duration-state-change'}>{name}</button>
))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-component pt-component-lg">
          {items.map((item) => (
<article key={item.name} className="diner-menu-item bg-surface border border-diner-border rounded-md overflow-hidden flex flex-col shadow-[0_3px_10px_rgba(24,24,27,0.06)]">
            <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-component flex flex-col gap-compact flex-1">
              <header className="flex items-center justify-between gap-compact">
                <h3 className="font-body text-headline-sm text-diner-ink">{item.name}</h3>
                <span className="font-label text-label-lg font-semibold text-diner-primary tabular-nums">{menu.currency}{item.price.toFixed(2)}</span>
              </header>
              <p className="font-body text-body-md text-diner-muted">{item.description}</p>
            </div>
          </article>
))}
        </div>
      </section>
    </>
  )
}
