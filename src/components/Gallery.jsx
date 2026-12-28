import site from '../data/site.json'

const card = 'bg-surface border border-diner-border rounded-md overflow-hidden flex flex-col shadow-[0_3px_10px_rgba(38,35,32,0.06)]'

export default function Gallery() {
  const { label, title, text, items } = site.gallery

  return (
    <section id="gallery" className="border-b border-diner-border py-section-md md:py-section-lg">
      <div className="max-w-[1200px] mx-auto px-standard md:px-component">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-component pb-component border-b border-diner-border">
          <div className="flex flex-col gap-compact">
            <span className="font-label text-label-md uppercase tracking-widest text-diner-primary">{label}</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-diner-ink">{title}</h2>
          </div>
          <p className="font-body text-body-md text-diner-muted max-w-[38ch]">{text}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-component pt-component-lg">
          {items.map((photo, index) => {
            // Repeating pattern: wide, narrow, narrow, wide
            const wide = index % 4 === 0 || index % 4 === 3

            return (
              <figure key={photo.image} className={`${wide ? 'md:col-span-7' : 'md:col-span-5'} ${card}`}>
                <div className={`aspect-[16/10] ${wide ? '' : 'md:aspect-auto md:flex-1'} w-full overflow-hidden bg-surface-container`}>
                  <img src={photo.image} alt={photo.alt} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <figcaption className="px-component py-standard border-t border-diner-border flex items-center justify-between gap-compact">
                  <span className="font-body text-body-md font-medium text-diner-ink">{photo.caption}</span>
                  <span className={`font-label text-label-md uppercase shrink-0 ${wide ? 'text-diner-primary' : 'text-diner-navy'}`}>{photo.tag}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}