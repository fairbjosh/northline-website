import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src="/northline-logo-white.svg"
              alt="Northline Facility Services"
              className="h-16 w-auto mb-6"
            />
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Premium commercial cleaning and post-construction services for Tampa Bay businesses, builders, and property managers.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <span className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-semibold uppercase tracking-wider-2">Built on Clean. Built on Trust.</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider-2 text-gold mb-5">Company</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider-2 text-gold mb-5">Services</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li>Commercial Janitorial</li>
              <li>Post-Construction Cleaning</li>
              <li>Final &amp; Rough Cleaning</li>
              <li>Medical Office Cleaning</li>
              <li>Day Porter Services</li>
              <li>Facility Maintenance</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider-2 text-gold mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a href="tel:+18135689313" className="hover:text-gold transition-colors block">
                  <span className="block text-white/50 text-xs uppercase tracking-wider-2 mb-1">Phone</span>
                  (813) 568-9313
                </a>
              </li>
              <li>
                <a href="mailto:nicole@northlinefs.com" className="hover:text-gold transition-colors block">
                  <span className="block text-white/50 text-xs uppercase tracking-wider-2 mb-1">Email</span>
                  nicole@northlinefs.com
                </a>
              </li>
              <li>
                <span className="block text-white/50 text-xs uppercase tracking-wider-2 mb-1">Service Area</span>
                Tampa · Sarasota · Orlando · Clearwater · St. Petersburg
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Northline Facility Services. All rights reserved.</p>
          <p className="uppercase tracking-wider-2">Licensed · Insured · Bonded</p>
        </div>
      </div>
    </footer>
  )
}
