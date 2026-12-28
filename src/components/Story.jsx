import site from '../data/site.json'

export default function Story() {
  return (
    <>
<section id="story" className="border-y border-diner-border bg-diner-navy/[0.04] py-section-lg">
        <div className="max-w-[1200px] mx-auto px-component">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-component-lg items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-diner-border bg-surface shadow-[0_4px_14px_rgba(24,24,27,0.07)]">
                <img src={site.story.image} alt={site.story.imageAlt} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-standard">
              <span className="font-label text-label-md uppercase tracking-widest text-diner-primary">{site.story.label}</span>
              <h2 className="font-headline text-headline-lg text-diner-ink">{site.story.title}</h2>
              {site.story.paragraphs.map((text) => (
<p key={text} className="font-body text-body-md text-diner-muted max-w-[56ch]">{text}</p>
))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
