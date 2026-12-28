import site from '../data/site.json'

export default function Contact() {
  // No backend yet: opens the visitor's email app with the message filled in
  const send = (event) => {
    event.preventDefault()
    const { name, email, message } = Object.fromEntries(new FormData(event.target))
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`)
    window.location.href = `mailto:${site.email}?subject=Website enquiry&body=${body}`
  }
  return (
    <>
<section id="contact" className="max-w-[1200px] mx-auto px-component py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-component-lg items-start">
          <div className="lg:col-span-5 flex flex-col gap-standard">
            <span className="font-label text-label-md uppercase tracking-widest text-diner-primary">{site.contact.label}</span>
            <h2 className="font-headline text-headline-lg text-diner-ink">{site.contact.title}</h2>
            <p className="font-body text-body-md text-diner-muted max-w-[42ch]">
              {site.contact.text}
            </p>
            <div className="pt-standard border-t border-diner-border flex flex-col gap-micro">
              <span className="font-label text-label-md uppercase text-diner-muted">{site.contact.phoneLabel}</span>
              <a href={`tel:${site.phoneLink}`} className="font-body text-body-md font-medium text-diner-primary hover:text-diner-primary-hover tabular-nums">{site.phone}</a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-diner-border rounded-md p-component-lg shadow-[0_3px_12px_rgba(24,24,27,0.06)]">
            <form onSubmit={send} className="flex flex-col gap-standard">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-standard">
                <label className="flex flex-col gap-compact">
                  <span className="font-label text-label-md text-diner-ink">Your Name</span>
                  <input type="text" name="name" required placeholder="Jordan Lee" className="w-full px-standard py-2.5 rounded-sm bg-diner-ground/60 border border-diner-border text-body-md text-diner-ink placeholder:text-diner-muted focus:border-diner-navy focus:ring-2 focus:ring-diner-navy/20 focus:outline-none" />
                </label>
                <label className="flex flex-col gap-compact">
                  <span className="font-label text-label-md text-diner-ink">Email</span>
                  <input type="email" name="email" required placeholder="jordan@example.com" className="w-full px-standard py-2.5 rounded-sm bg-diner-ground/60 border border-diner-border text-body-md text-diner-ink placeholder:text-diner-muted focus:border-diner-navy focus:ring-2 focus:ring-diner-navy/20 focus:outline-none" />
                </label>
              </div>
              <label className="flex flex-col gap-compact">
                <span className="font-label text-label-md text-diner-ink">Message</span>
                <textarea name="message" rows={3} required placeholder="Tell us about your pickup order or group breakfast..." className="w-full px-standard py-2.5 rounded-sm bg-diner-ground/60 border border-diner-border text-body-md text-diner-ink placeholder:text-diner-muted focus:border-diner-navy focus:ring-2 focus:ring-diner-navy/20 focus:outline-none"></textarea>
              </label>
              <div>
                <button type="submit" className="inline-flex items-center justify-center px-component min-h-[44px] rounded-sm bg-diner-primary text-on-diner-primary font-label text-label-lg hover:bg-diner-primary-hover shadow-[0_2px_6px_rgba(24,24,27,0.12)] transition-colors duration-state-change">
                  {site.contact.button}
                </button>
                
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
