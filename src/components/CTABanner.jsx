import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-grid-navy opacity-50" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="container-x relative section-pad">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="eyebrow">Ready When You Are</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl mb-5">
              Let&apos;s talk about your <span className="text-gold">facility</span>.
            </h2>
            <p className="text-white/75 text-lg max-w-2xl">
              Request a quote and a Northline representative will follow up within one business day with a site assessment and a scoped proposal.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link to="/contact" className="btn-primary w-full justify-center">
              Request a Quote
            </Link>
            <a href="tel:+18135689313" className="btn-secondary w-full justify-center">
              Call (813) 568-9313
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
