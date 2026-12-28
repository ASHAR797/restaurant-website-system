import site from '../data/site.json'

export default function Footer() {
  return (
    <>
<footer className="border-t border-diner-border bg-surface text-diner-ink py-component-lg">
      <div className="max-w-[1200px] mx-auto px-component flex flex-col sm:flex-row items-start sm:items-center justify-between gap-standard">
        <div className="flex flex-col gap-micro">
          <span className="font-headline text-headline-sm text-diner-ink">{site.name}</span>
          <span className="font-body text-body-sm text-diner-muted">{site.address.street} · {site.email}</span>
        </div>
        <div className="flex items-center gap-component font-label text-label-lg text-diner-muted">
          <a href="#menu" className="hover:text-diner-primary">Menu</a>
          <a href="#contact" className="hover:text-diner-primary">Contact</a>
          {site.social.filter((s) => s.url).map((s) => (
<a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-diner-primary">{s.label}</a>
))}
        </div>
      </div>
    </footer>
    </>
  )
}
