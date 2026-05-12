export default function PageHero({ eyebrow, title, accent, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-grid-navy opacity-50" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] bg-gold/10 rounded-full blur-3xl" />
      <div className="container-x relative pt-20 pb-20 lg:pt-28 lg:pb-24">
        <div className="max-w-4xl">
          {eyebrow && (
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-wider-2">{eyebrow}</span>
            </div>
          )}
          <h1 className="h-display text-5xl sm:text-6xl lg:text-7xl mb-5">
            {title} {accent && <span className="text-gold">{accent}</span>}
          </h1>
          {subtitle && (
            <p className="text-white/75 text-lg lg:text-xl max-w-3xl leading-relaxed">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  )
}
