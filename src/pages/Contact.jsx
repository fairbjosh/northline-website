import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'

const serviceOptions = [
  'Commercial Janitorial',
  'Post-Construction Cleaning',
  'Final Cleaning',
  'Rough Cleaning',
  'Day Porter Services',
  'Medical Office Cleaning',
  'Office Cleaning',
  'Facility Maintenance',
  'Other'
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please complete your name, email, and a brief message.')
      return
    }
    setError('')
    // In production, post to backend / email service / CRM
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s talk about"
        accent="your facility."
        subtitle="Request a quote, schedule a site assessment, or speak with a Northline representative. We respond within one business day."
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-7 reveal">
              <div className="bg-white border border-navy/10 p-7 lg:p-10 shadow-premium">
                <h2 className="h-display text-3xl lg:text-4xl text-navy mb-2">
                  Request a Quote
                </h2>
                <p className="text-navy/65 mb-8">
                  Tell us about your facility and we&apos;ll follow up with a site assessment and scoped proposal.
                </p>

                {submitted ? (
                  <div className="border-l-4 border-gold bg-navy-50/40 p-6">
                    <h3 className="font-display font-bold text-xl uppercase text-navy mb-2">Thank you.</h3>
                    <p className="text-navy/75">
                      Your request has been received. A Northline representative will follow up within one business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5" noValidate>
                    <FormField label="Name" name="name" value={form.name} onChange={onChange} required />
                    <FormField label="Company" name="company" value={form.company} onChange={onChange} />
                    <FormField label="Phone" name="phone" type="tel" value={form.phone} onChange={onChange} />
                    <FormField label="Email" name="email" type="email" value={form.email} onChange={onChange} required />
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider-2 text-navy mb-2">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={onChange}
                        className="w-full bg-white border border-navy/15 px-4 py-3.5 text-navy focus:outline-none focus:border-gold transition-colors"
                      >
                        <option value="">Select a service…</option>
                        {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider-2 text-navy mb-2">
                        Message <span className="text-gold">*</span>
                      </label>
                      <textarea
                        name="message"
                        rows="5"
                        value={form.message}
                        onChange={onChange}
                        placeholder="Tell us about the facility, scope, and timeline."
                        className="w-full bg-white border border-navy/15 px-4 py-3.5 text-navy focus:outline-none focus:border-gold transition-colors resize-y"
                      />
                    </div>

                    {error && (
                      <div className="sm:col-span-2 text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
                        {error}
                      </div>
                    )}

                    <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 pt-1">
                      <button type="submit" className="btn-primary">
                        Submit Request
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                      </button>
                      <a href="tel:+18135689313" className="btn-outline-navy">Call Now</a>
                    </div>
                    <p className="sm:col-span-2 text-xs text-navy/50">
                      By submitting this form, you consent to be contacted by Northline Facility Services regarding your inquiry.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5 reveal">
              <div className="bg-navy text-white p-8 lg:p-10 relative overflow-hidden mb-6">
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-gold/10 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="eyebrow">Direct Contact</div>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-tight mb-8">
                    Speak with us.
                  </h3>

                  <a
                    href="tel:+18135689313"
                    className="flex items-start gap-4 mb-6 group"
                  >
                    <div className="w-10 h-10 bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider-2 text-white/50">Phone</div>
                      <div className="text-xl font-semibold group-hover:text-gold transition-colors">(813) 568-9313</div>
                    </div>
                  </a>

                  <a
                    href="mailto:nicole@northlinefs.com"
                    className="flex items-start gap-4 mb-6 group"
                  >
                    <div className="w-10 h-10 bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider-2 text-white/50">Email</div>
                      <div className="text-base font-semibold group-hover:text-gold transition-colors break-all">nicole@northlinefs.com</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gold/15 flex items-center justify-center text-gold flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider-2 text-white/50">Service Area</div>
                      <div className="text-base font-semibold leading-relaxed">
                        Tampa · Sarasota · Orlando<br />Clearwater · St. Petersburg
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-navy/10 p-7">
                <div className="eyebrow">Response Time</div>
                <p className="text-navy/75 leading-relaxed">
                  We respond to all quote requests within <span className="font-semibold text-navy">one business day.</span> For active project sites needing immediate attention, call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function FormField({ label, name, type = 'text', value, onChange, required }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-bold uppercase tracking-wider-2 text-navy mb-2">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-white border border-navy/15 px-4 py-3.5 text-navy focus:outline-none focus:border-gold transition-colors"
      />
    </div>
  )
}
