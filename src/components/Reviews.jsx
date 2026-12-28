import site from '../data/site.json'
import Stars from './Stars.jsx'

export default function Reviews() {
  return (
    <>
<section id="reviews" className="border-b border-diner-border bg-diner-navy/[0.04] py-section-md md:py-section-lg">        <div className="max-w-[1200px] mx-auto px-standard md:px-component">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-component pb-component border-b border-diner-border">
            <div className="flex flex-col gap-compact">
              <span className="font-label text-label-md uppercase tracking-widest text-diner-primary">{site.reviews.label}</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-diner-ink">{site.reviews.title}</h2>
            </div>

            <div className="inline-flex items-center gap-standard self-start md:self-auto shrink-0 px-standard py-compact rounded-md bg-surface border border-diner-border shadow-[0_2px_6px_rgba(38,35,32,0.05)]">
              <div className="flex items-center gap-1 text-diner-accent shrink-0" aria-label={`${site.reviews.average} out of 5 stars`}>
                <Stars />
</div>
              <span className="font-headline text-headline-sm text-diner-ink tabular-nums whitespace-nowrap">{site.reviews.average} / 5.0</span>
              <span className="font-body text-body-sm text-diner-muted whitespace-nowrap">{site.reviews.note}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-component pt-component-lg">
            {site.reviews.items.map((review) => (
<blockquote key={review.name} className="bg-surface border border-diner-border rounded-md p-component flex flex-col justify-between gap-standard shadow-[0_2px_8px_rgba(38,35,32,0.05)]">
              <div className="flex flex-col gap-standard">
                <div className="flex items-center justify-between gap-compact">
                  <div className="flex items-center gap-1 text-diner-accent" aria-label={`${review.score} out of 5 stars`}>
                    <Stars />
</div>
                  <span className="font-label text-label-lg font-semibold text-diner-ink tabular-nums">{review.score}</span>
                </div>
                <p className="font-body text-body-md text-diner-ink">&#34;{review.text}&#34;</p>
              </div>
              <footer className="font-label text-label-md uppercase text-diner-muted">{site.reviews.tag} · {review.name}</footer>
            </blockquote>
))}
          </div>
        </div>
      </section>
    </>
  )
}
