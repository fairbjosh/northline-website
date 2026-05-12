export const services = [
  {
    id: 'commercial-janitorial',
    title: 'Commercial Janitorial',
    short: 'Recurring janitorial programs built for offices, multi-tenant buildings, and corporate campuses.',
    long: 'Structured nightly and weekly programs designed around your operating hours and tenant expectations. Trained crews, written scopes, and managed quality control on every account.',
    icon: 'janitorial',
    points: ['Nightly, weekly, or custom schedules', 'Written scope of work', 'Supervised crews', 'Quality control audits']
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Cleaning',
    short: 'Construction-aware crews that hand the building back to the owner ready for occupancy.',
    long: 'We work alongside general contractors through closeout. Drywall dust, adhesive residue, paint overspray, debris removal — handled to spec without missing the punch list.',
    icon: 'construction',
    points: ['Coordinated with GC schedule', 'Rough, final, and touch-up phases', 'Punch-list ready', 'Detail-driven execution']
  },
  {
    id: 'final-cleaning',
    title: 'Final Cleaning',
    short: 'The last pass before turnover. White-glove detail for handoff and walkthroughs.',
    long: 'Glass, fixtures, hardware, baseboards, vents — every visible surface prepared for owner inspection. Built for tight schedules and zero-defect turnovers.',
    icon: 'final',
    points: ['White-glove detail', 'Walkthrough-ready', 'Tight turnaround crews', 'Documented checklists']
  },
  {
    id: 'rough-cleaning',
    title: 'Rough Cleaning',
    short: 'Bulk debris removal and dust knockdown during active construction phases.',
    long: 'Initial cleanup to clear the site for trades. Debris, sweep-down, dust control, and prep for finish work. Scheduled around your build to keep momentum.',
    icon: 'rough',
    points: ['Debris removal', 'Dust knockdown', 'Trade-stage scheduling', 'Site prep for finishes']
  },
  {
    id: 'day-porter',
    title: 'Day Porter Services',
    short: 'On-site, in-uniform staffing for high-traffic facilities throughout the business day.',
    long: 'A dedicated porter keeps lobbies, restrooms, breakrooms, and common areas presentation-ready during operating hours. Direct point of contact, no surprises.',
    icon: 'porter',
    points: ['Uniformed on-site staff', 'Lobby & restroom maintenance', 'Real-time response', 'Tenant-facing presentation']
  },
  {
    id: 'medical-office',
    title: 'Medical Office Cleaning',
    short: 'Disciplined protocols for clinical environments, exam rooms, and patient-facing spaces.',
    long: 'Color-coded equipment, hospital-grade disinfectants, and trained staff who understand traffic flow, infection control, and the difference between cleaning and sanitization.',
    icon: 'medical',
    points: ['Hospital-grade disinfection', 'Color-coded protocols', 'Trained medical-office crews', 'Exam & common-area focus']
  },
  {
    id: 'office-cleaning',
    title: 'Office Cleaning',
    short: 'Recurring service programs for professional offices, suites, and corporate floors.',
    long: 'Quiet, consistent, after-hours service that respects your space and your tenants. From single-suite tenants to multi-floor corporate environments.',
    icon: 'office',
    points: ['After-hours service', 'Suite and floor programs', 'Consistent crew assignment', 'Detailed scope tracking']
  }
]

export const serviceIcon = (name, className = 'w-8 h-8') => {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'janitorial':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6M9 11h6" />
        </svg>
      )
    case 'construction':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M2 20h20M4 20V10l8-6 8 6v10M9 20v-6h6v6M3 10l9-7 9 7" />
        </svg>
      )
    case 'final':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M20 6 9 17l-5-5" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      )
    case 'rough':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M14 4 4 14l6 6 10-10-6-6zM14 4l4-2M20 10l2-4" />
        </svg>
      )
    case 'porter':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <circle cx="12" cy="7" r="4" />
          <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
        </svg>
      )
    case 'medical':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <path d="M12 2v20M2 12h20" />
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
      )
    case 'office':
      return (
        <svg viewBox="0 0 24 24" className={className} {...stroke}>
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path d="M3 9h18M9 21V9M15 21V9" />
        </svg>
      )
    default:
      return null
  }
}
