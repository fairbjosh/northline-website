import { Link } from 'react-router-dom'
import { services, serviceIcon } from '../data/services.jsx'
import CTABanner from '../components/CTABanner.jsx'

const industries = [
  { name: 'General Contractors', desc: 'Closeout cleans built to GC standards.' },
  { name: 'Property Managers', desc: 'Recurring programs across portfolios.' },
  { name: 'Office Managers', desc: 'Quiet, after-hours office service.' },
  { name: 'Medical Offices', desc: 'Disciplined clinical protocols.' },
  { name: 'Commercial Owners', desc: 'Single-point accountability.' },
  { name: 'Facility Directors', desc: 'Detailed reporting and QC.' }
]

const differentiators = [
  {
    num: '01',
    title: 'Commercial-Focused',
    desc: 'We don’t do homes. Every system is built for commercial buildings, contractors, and property managers.'
  },
  {
    num: '02',
    title: 'Construction-Aware',
    desc: 'We work the way builders work. Coordinated with the schedule, ready for the punch list.'
  },
  {
    num: '03',
    title: 'Professional Communication',
    desc: 'Direct points of contact, written scopes, and responsive ownership on every account.'
  },
  {
    num: '04',
    title: 'Reliable Scheduling',
    desc: 'Crews show up. Programs hold. No surprises, no missed shifts, no excuses.'
  },
  {
    num: '05',
    title: 'Quality Control',
    desc: 'Documented checklists, supervisor walks, and audit cycles on every recurring account.'
  },
  {
    num: '06',
    title: 'Detail-Driven Execution',
    desc: 'The standard isn’t clean. The standard is presentation-ready.'
  }
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-grid-navy opacity-60" />
        <div className="absolute -top-48 -right-32 w-[40rem] h-[40rem] bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-48 -left-32 w-[36rem] h-[36rem] bg-gold/5 rounded-full blur-3xl" />

        <div className="container-x relative pt-20 pb-24 lg:pt-32 lg:pb-36">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 reveal">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-gold" />
                <span className="text-gold text-xs font-semibold uppercase tracking-wider-2">Tampa Bay · Florida</span>
              </div>
              <h1 className="h-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-6">
                Northline <br />
                <span className="text-gold">Facility Services</span>
              </h1>
              <p className="text-2xl lg:text-3xl font-display font-semibold text-white/90 mb-4 tracking-wide">
                Built on Clean. Built on Trust.
              </p>
              <p className="text-base lg:text-lg text-white/70 max-w-2xl mb-10 leading-relaxed">
                Commercial cleaning and post-construction cleaning services for Tampa Bay businesses, builders, and property managers. Premium standards. Commercial discipline. Construction credibility.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-primary">
                  Request a Quote
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
                <a href="tel:+18135689313" className="btn-secondary">
                  Call (813) 568-9313
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 reveal">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-gold/30 to-transparent rounded-sm" />
                <div className="relative bg-navy-400/40 border border-gold/30 backdrop-blur p-8 lg:p-10 rounded-sm">
                  <div className="text-xs font-semibold uppercase tracking-wider-2 text-gold mb-6">Trusted By</div>
                  <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    {['General Contractors', 'Property Managers', 'Medical Offices', 'Corporate Offices', 'Facility Directors', 'Commercial Owners'].map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C7A343" strokeWidth="3" className="mt-1 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        <span className="text-sm text-white/90 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-wider-2">Service Area</div>
                      <div className="text-sm text-white font-semibold">Tampa Bay · Florida</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/50 uppercase tracking-wider-2">Coverage</div>
                      <div className="text-sm text-white font-semibold">5 Major Markets</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7 reveal">
              <div className="eyebrow">What We Do</div>
              <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl text-navy">
                Commercial cleaning. <br />
                <span className="text-gold">Built for the way buildings work.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 reveal">
              <p className="text-navy/70 text-lg leading-relaxed">
                Recurring janitorial, post-construction handoff, and facility support — delivered by trained crews under structured quality control.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.slice(0, 6).map((s, i) => (
              <Link
                key={s.id}
                to="/services"
                className="reveal group relative p-7 lg:p-8 bg-white border border-navy/10 hover:border-gold transition-all duration-300 hover:shadow-premium"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="text-gold mb-6">{serviceIcon(s.icon, 'w-10 h-10')}</div>
                <h3 className="font-display font-bold text-xl lg:text-2xl uppercase text-navy mb-3 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-navy/70 leading-relaxed mb-6">{s.short}</p>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider-2 text-gold group-hover:gap-3 transition-all">
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </div>
                <span className="absolute top-0 left-0 w-12 h-1 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className="btn-outline-navy">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* WHY NORTHLINE */}
      <section className="section-pad bg-navy-50/40 relative overflow-hidden">
        <div className="container-x relative">
          <div className="max-w-3xl mb-14 reveal">
            <div className="eyebrow">Why Northline</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl text-navy">
              Premium standards. <span className="text-gold">No shortcuts.</span>
            </h2>
            <p className="text-navy/70 text-lg mt-5 leading-relaxed">
              The reason builders and property managers choose Northline isn&apos;t marketing. It&apos;s execution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10">
            {differentiators.map((d, i) => (
              <div
                key={d.num}
                className="reveal bg-white p-8 lg:p-10 hover:bg-navy hover:text-white transition-colors duration-300 group"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="font-display text-5xl font-bold text-gold mb-6">{d.num}</div>
                <h3 className="font-display font-bold text-xl uppercase text-navy group-hover:text-white mb-3 tracking-tight transition-colors">
                  {d.title}
                </h3>
                <p className="text-sm text-navy/70 group-hover:text-white/80 leading-relaxed transition-colors">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-6 reveal">
              <div className="eyebrow">Industries Served</div>
              <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl text-navy">
                Built for <span className="text-gold">commercial.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 reveal flex items-end">
              <p className="text-navy/70 text-lg leading-relaxed">
                We work with the people responsible for buildings — and we work the way they do. Scheduled. Documented. Accountable.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, i) => (
              <div
                key={ind.name}
                className="reveal group relative p-7 border-l-4 border-gold bg-navy-50/40 hover:bg-navy hover:text-white transition-colors duration-300"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <h3 className="font-display font-bold text-lg uppercase text-navy group-hover:text-white mb-2 tracking-tight transition-colors">
                  {ind.name}
                </h3>
                <p className="text-sm text-navy/70 group-hover:text-white/80 transition-colors">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="section-pad bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-navy opacity-40" />
        <div className="container-x relative">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 reveal">
              <div className="eyebrow">Service Area</div>
              <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl mb-5">
                Tampa Bay & <span className="text-gold">Central Florida.</span>
              </h2>
              <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
                Northline operates across the I-4 corridor and the greater Tampa Bay region — covering five major commercial markets with local crews.
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-md">
                {['Tampa', 'Sarasota', 'Orlando', 'Clearwater', 'St. Petersburg'].map((city) => (
                  <li key={city} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-gold rotate-45" />
                    <span className="text-white font-semibold">{city}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link to="/contact" className="btn-primary">Request Site Assessment</Link>
              </div>
            </div>
            <div className="lg:col-span-6 reveal">
              <ServiceAreaMap />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="max-w-2xl mb-14 reveal">
            <div className="eyebrow">What Clients Say</div>
            <h2 className="h-display text-4xl sm:text-5xl lg:text-6xl text-navy">
              The standard <span className="text-gold">our clients expect.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                quote: 'Northline handled our post-construction cleans on a tight closeout schedule. The crews understood the punch list and the building was ready for walkthrough on time.',
                name: 'General Contractor',
                role: 'Tampa, FL'
              },
              {
                quote: 'Reliable scheduling, consistent crews, and direct communication. They run the program so I don’t have to manage it.',
                name: 'Property Manager',
                role: 'Sarasota, FL'
              },
              {
                quote: 'Their medical office protocols are disciplined. Color-coded equipment, documented checklists, and crews who understand the environment.',
                name: 'Medical Office Director',
                role: 'Orlando, FL'
              }
            ].map((t, i) => (
              <div
                key={i}
                className="reveal relative p-8 lg:p-10 bg-navy-50/40 border-t-4 border-gold"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="#C7A343" className="mb-5 opacity-80">
                  <path d="M9.5 8C6.5 8 4 10.5 4 13.5V18h5v-4.5H6.5C6.5 12 7.8 11 9.5 11V8zm9 0C15.5 8 13 10.5 13 13.5V18h5v-4.5h-2.5c0-1.5 1.3-2.5 3-2.5V8z"/>
                </svg>
                <p className="text-navy/85 text-base lg:text-lg leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="pt-5 border-t border-navy/10">
                  <div className="font-display font-bold uppercase text-navy text-sm tracking-wide">{t.name}</div>
                  <div className="text-xs text-navy/60 uppercase tracking-wider-2 mt-1">{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-xs uppercase tracking-wider-2 text-navy/40">
            Representative client feedback. Full references available on request.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  )
}

function ServiceAreaMap() {
  const cities = [
    { name: 'Clearwater', x: 22, y: 38 },
    { name: 'Tampa', x: 32, y: 44 },
    { name: 'St. Petersburg', x: 24, y: 56 },
    { name: 'Sarasota', x: 28, y: 78 },
    { name: 'Orlando', x: 72, y: 30 }
  ]
  return (
    <div className="relative aspect-[5/4] w-full bg-navy-400/40 border border-gold/30 p-6 lg:p-8">
      <div className="absolute inset-0 bg-grid-navy opacity-50" />
      <svg viewBox="0 0 100 100" className="relative w-full h-full">
        {/* Simplified peninsula silhouette */}
        <path
          d="M18 12 Q26 10 32 14 L34 22 Q38 24 36 32 L40 40 Q44 44 42 52 L36 64 Q32 76 30 88 Q26 92 22 88 Q18 82 18 72 L16 62 Q14 50 16 38 L14 28 Q14 18 18 12 Z M58 18 Q72 16 84 22 L86 32 Q82 38 78 36 Q72 34 68 38 L60 38 Q56 32 58 26 Z"
          fill="rgba(199, 163, 67, 0.08)"
          stroke="rgba(199, 163, 67, 0.4)"
          strokeWidth="0.3"
        />
        {/* Coverage circles */}
        {cities.map((c) => (
          <circle key={c.name + '-glow'} cx={c.x} cy={c.y} r="7" fill="rgba(199, 163, 67, 0.12)" />
        ))}
        {/* City connections */}
        {cities.slice(0, -1).map((c, i) => (
          <line
            key={c.name + '-line'}
            x1={c.x}
            y1={c.y}
            x2={cities[i + 1].x}
            y2={cities[i + 1].y}
            stroke="rgba(199, 163, 67, 0.35)"
            strokeWidth="0.4"
            strokeDasharray="1 1"
          />
        ))}
        {/* City markers */}
        {cities.map((c) => (
          <g key={c.name}>
            <circle cx={c.x} cy={c.y} r="1.5" fill="#C7A343" />
            <circle cx={c.x} cy={c.y} r="3" fill="none" stroke="#C7A343" strokeWidth="0.4" />
            <text
              x={c.x + 4}
              y={c.y + 1}
              fontSize="2.6"
              fill="#FFFFFF"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {c.name}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-4 right-5 text-[10px] uppercase tracking-wider-2 text-white/50">
        Tampa Bay · Central FL
      </div>
    </div>
  )
}
