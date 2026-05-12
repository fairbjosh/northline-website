import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import CTABanner from '../components/CTABanner.jsx'

const values = [
  {
    title: 'Reliability',
    body: 'Crews show up. Programs hold. The schedule is the schedule. When buildings are running, the people responsible for them need a vendor who never becomes the variable.'
  },
  {
    title: 'Accountability',
    body: 'One point of contact. Written scopes. Documented quality control. Northline owns the outcome — no excuses, no finger-pointing.'
  },
  {
    title: 'Detail Orientation',
    body: 'The standard isn’t clean. The standard is presentation-ready. Baseboards, vents, fixtures, glass, hardware — the details are the difference.'
  },
  {
    title: 'Construction Understanding',
    body: 'We work the way builders work. We understand punch lists, closeout schedules, dust control, and the difference between rough and final phases.'
  },
  {
    title: 'Commercial Professionalism',
    body: 'Uniformed crews. Professional communication. Insurance and documentation in order. This is a commercial operation, not a service call.'
  }
]

const stats = [
  { num: '5', label: 'Major Markets Served' },
  { num: '24/7', label: 'Scheduling Flexibility' },
  { num: '100%', label: 'Commercial Focus' },
  { num: '1', label: 'Point of Contact' }
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Northline"
        title="A commercial cleaning company"
        accent="built differently."
        subtitle="Northline Facility Services was built for the people who run buildings — general contractors, property managers, facility directors, and commercial operators who need a vendor who works the way they do."
      />

      {/* STORY */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 reveal">
              <div className="eyebrow">Our Story</div>
              <h2 className="h-display text-4xl sm:text-5xl text-navy mb-7">
                Built on <span className="text-gold">clean.</span> <br />
                Built on <span className="text-gold">trust.</span>
              </h2>
              <div className="space-y-5 text-navy/80 text-lg leading-relaxed">
                <p>
                  Northline Facility Services was founded on a straightforward premise: the commercial cleaning industry was full of vendors, but short on operators. Buildings deserve a partner that treats their facility like a business — not a service ticket.
                </p>
                <p>
                  We built Northline around the people who actually run buildings. The general contractor finishing a closeout schedule. The property manager fielding tenant calls. The facility director responsible for presentation across a portfolio.
                </p>
                <p>
                  Our crews are trained for commercial environments. Our scopes are written. Our scheduling is reliable. And our standard isn&apos;t clean — it&apos;s presentation-ready. That&apos;s the difference, and it&apos;s why builders and property managers across Tampa Bay rely on us.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 reveal">
              <div className="bg-navy text-white p-8 lg:p-10 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-gold/10 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="text-xs font-bold uppercase tracking-wider-2 text-gold mb-6">Our Position</div>
                  <p className="font-display text-2xl lg:text-3xl leading-tight mb-6">
                    &ldquo;A premium commercial cleaning company with construction credibility.&rdquo;
                  </p>
                  <div className="h-px bg-white/10 my-6" />
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((s) => (
                      <div key={s.label}>
                        <div className="font-display text-4xl font-bold text-gold mb-1">{s.num}</div>
                        <div className="text-xs uppercase tracking-wider-2 text-white/70">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-pad bg-navy-50/40">
        <div className="container-x">
          <div className="max-w-2xl mb-14 reveal">
            <div className="eyebrow">What We Stand On</div>
            <h2 className="h-display text-4xl sm:text-5xl text-navy">
              The standards <span className="text-gold">behind the work.</span>
            </h2>
          </div>

          <div className="space-y-px bg-navy/10">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="reveal bg-white p-8 lg:p-10 grid lg:grid-cols-12 gap-6 hover:bg-navy hover:text-white group transition-colors duration-300"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="lg:col-span-1 font-display text-3xl font-bold text-gold">0{i + 1}</div>
                <div className="lg:col-span-4">
                  <h3 className="font-display font-bold text-2xl uppercase text-navy group-hover:text-white tracking-tight transition-colors">
                    {v.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-navy/75 group-hover:text-white/85 leading-relaxed transition-colors">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="reveal">
              <div className="eyebrow">Who We Serve</div>
              <h2 className="h-display text-4xl sm:text-5xl text-navy mb-6">
                We work for the people <span className="text-gold">responsible for buildings.</span>
              </h2>
              <p className="text-navy/75 text-lg leading-relaxed mb-8">
                Northline programs are built for commercial accountability — coordinated schedules, written communication, supervised crews, and documented quality.
              </p>
              <Link to="/contact" className="btn-outline-navy">Request a Quote</Link>
            </div>
            <div className="reveal grid grid-cols-2 gap-3">
              {['General Contractors', 'Property Managers', 'Office Managers', 'Medical Offices', 'Commercial Owners', 'Facility Directors'].map((c) => (
                <div key={c} className="p-5 border-l-4 border-gold bg-navy-50/40">
                  <span className="font-display font-bold uppercase text-navy text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
