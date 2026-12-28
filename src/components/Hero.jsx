import site from '../data/site.json'

export default function Hero() {
  return (
    <>
<section className="max-w-[1200px] mx-auto px-standard md:px-component pt-section-sm pb-section-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-component-lg items-center">
          <div className="lg:col-span-5 flex flex-col gap-component">
            <div className="inline-flex items-center gap-compact self-start px-3 py-1 rounded-full bg-surface border border-diner-border shadow-[0_2px_6px_rgba(24,24,27,0.05)]">
              <span className="w-2 h-2 rounded-full bg-diner-accent shrink-0" aria-hidden="true"></span>
              <span className="font-label text-label-md uppercase tracking-widest text-diner-navy">{site.hero.badge}</span>
            </div>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-diner-ink text-balance">
              {site.hero.title}
            </h1>
            <p className="font-body text-body-lg text-diner-muted max-w-[46ch]">
              {site.hero.text}
            </p>
            <div className="flex flex-wrap items-center gap-component pt-compact">
              <a href="#menu" className="inline-flex items-center justify-center px-component min-h-[44px] rounded-sm bg-diner-primary text-on-diner-primary font-label text-label-lg hover:bg-diner-primary-hover shadow-[0_2px_8px_rgba(24,24,27,0.12)] transition-colors duration-state-change">
                View Menu
              </a>
              <a href={`tel:${site.phoneLink}`} className="inline-flex items-center min-h-[44px] font-label text-label-lg text-diner-ink underline underline-offset-4 decoration-diner-border hover:decoration-diner-primary transition-colors duration-state-change tabular-nums">
                Call {site.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-diner-border bg-surface shadow-[0_6px_18px_rgba(24,24,27,0.08)]">
              <img src={site.hero.image} alt={site.hero.imageAlt} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
