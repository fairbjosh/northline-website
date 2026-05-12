import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import CTABanner from '../components/CTABanner.jsx'
import { services, serviceIcon } from '../data/services.jsx'

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Commercial cleaning"
        accent="programs."
        subtitle="From recurring janitorial to post-construction handoff — Northline delivers structured service programs scoped, scheduled, and managed for commercial operators."
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {services.map((s, i) => (
              <article
                key={s.id}
                className="reveal group relative bg-white border border-navy/10 hover:border-gold transition-all duration-300 hover:shadow-premium overflow-hidden"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="absolute top-0 left-0 w-16 h-1 bg-gold" />
                <div className="p-8 lg:p-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="text-gold">{serviceIcon(s.icon, 'w-12 h-12')}</div>
                    <span className="text-xs font-bold uppercase tracking-wider-2 text-navy/30">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="h-display text-2xl lg:text-3xl text-navy mb-4">{s.title}</h2>
                  <p className="text-navy/70 leading-relaxed mb-6">{s.long}</p>

                  <ul className="space-y-2.5 mb-7">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-navy/80">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C7A343" strokeWidth="3" className="mt-0.5 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider-2 text-navy hover:text-gold transition-colors"
                  >
                    Request This Service
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad bg-navy-50/40">
        <div className="container-x">
          <div className="max-w-2xl mb-14 reveal">
            <div className="eyebrow">Our Process</div>
            <h2 className="h-display text-4xl sm:text-5xl text-navy">
              Scoped. Scheduled. <span className="text-gold">Accountable.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-navy/10">
            {[
              { num: '01', t: 'Site Assessment', d: 'Walk the property, document the scope, identify the operational realities.' },
              { num: '02', t: 'Written Scope', d: 'Detailed scope of work, frequency, and pricing — clear and committed.' },
              { num: '03', t: 'Crew Mobilization', d: 'Trained crews, written checklists, and a dedicated supervisor on the account.' },
              { num: '04', t: 'Quality Control', d: 'Documented audits, supervisor walks, and ongoing communication with the client.' }
            ].map((step, i) => (
              <div
                key={step.num}
                className="reveal bg-white p-8 lg:p-10 relative"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="font-display text-5xl font-bold text-gold mb-5">{step.num}</div>
                <h3 className="font-display font-bold text-xl uppercase text-navy mb-3 tracking-tight">{step.t}</h3>
                <p className="text-sm text-navy/70 leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
