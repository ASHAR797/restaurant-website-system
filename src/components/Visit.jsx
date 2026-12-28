import site from '../data/site.json'

export default function Visit() {
  const query = encodeURIComponent(site.mapQuery)
  return (
    <>
<section id="visit" className="border-t border-diner-border bg-diner-navy/[0.04] py-section-lg">
        <div className="max-w-[1200px] mx-auto px-component">
          <div className="flex flex-col gap-compact mb-component-lg">
            <span className="font-label text-label-md uppercase tracking-widest text-diner-primary">{site.visit.label}</span>
            <h2 className="font-headline text-headline-lg text-diner-ink">{site.visit.title}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-component-lg items-stretch">
            
            <div className="lg:col-span-7 rounded-md border border-diner-border bg-diner-ground overflow-hidden flex flex-col shadow-[0_3px_12px_rgba(38,35,32,0.06)] min-h-[360px]">
              <iframe title={`Map of ${site.name}`} src={`https://www.google.com/maps?q=${query}&z=16&output=embed`} className="w-full h-full min-h-[360px] flex-1 border-0 block" referrerPolicy="no-referrer-when-downgrade" allowFullScreen>
              </iframe>
            </div>

            
            <div className="lg:col-span-5 bg-surface border border-diner-border rounded-md p-component-lg flex flex-col justify-between gap-component shadow-[0_3px_12px_rgba(24,24,27,0.06)]">
              <div className="flex flex-col gap-standard">
                <div className="flex flex-col gap-micro">
                  <span className="font-label text-label-md uppercase text-diner-primary">Address &amp; Transit</span>
                  <h3 className="font-headline text-headline-md text-diner-ink">{site.address.street}</h3>
                  <p className="font-body text-body-md text-diner-muted">{site.address.area}</p>
                  <p className="font-body text-body-sm text-diner-muted">{site.address.transit}</p>
                </div>

                <div className="border-t border-diner-border pt-standard flex flex-col gap-compact tabular-nums">
                  <span className="font-label text-label-md uppercase text-diner-primary mb-micro">Hours</span>
                  {site.hours.map((slot) => (
<div key={slot.days} className="flex flex-wrap justify-between gap-x-standard gap-y-1 text-body-md">
                    <span className="text-diner-muted">{slot.days}</span>
                    <span className="text-diner-ink font-medium shrink-0">{slot.time}</span>
                  </div>
))}
                </div>

                <div className="border-t border-diner-border pt-standard flex flex-col gap-micro">
                  <a href={`tel:${site.phoneLink}`} className="font-body text-body-md font-medium text-diner-primary hover:text-diner-primary-hover tabular-nums">{site.phone}</a>
                  <a href={`mailto:${site.email}`} className="font-body text-body-md text-diner-muted hover:text-diner-navy">{site.email}</a>
                </div>
              </div>

              <a href={`https://maps.google.com/?q=${query}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-standard min-h-[44px] rounded-sm bg-diner-primary text-on-diner-primary font-label text-label-lg hover:bg-diner-primary-hover shadow-[0_2px_6px_rgba(24,24,27,0.12)] transition-colors duration-state-change">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
