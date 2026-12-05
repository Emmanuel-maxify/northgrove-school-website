// Central content for the Northgrove sustainability consultancy website.
// Edit text, images and links here — components only handle layout and interaction.
//
// Northgrove is a fictional concept brand. All people, figures, engagements
// and contact details below are its own consistent placeholder content,
// written for this demonstration. Nothing here describes a real company,
// a real client, or a real-world result.

// The owner's own Calendly account (Emmanuel Ayomide) — "30 Minute Meeting"
// event type, used as the consultation-booking route, labelled
// "Book a consultation" throughout.
export const CALENDLY_URL = 'https://calendly.com/emmanuelblue123/30min'

export const COMPANY = {
  name: 'Northgrove',
  descriptor: 'Sustainability consultancy',
  tagline: 'Carbon, measured properly.',
  location: 'Austin, Texas',
  email: 'hello@northgrove.example',
  phone: '(512) 555-0164',
  phoneHref: 'tel:+15125550164',
  address: ['Northgrove', '400 Congress Ave, Suite 1200', 'Austin, TX 78701'],
}

// Minimal single-row navigation: five section links + one CTA.
export const NAV_ITEMS = [
  { href: '#services', label: 'Services', id: 'services' },
  { href: '#approach', label: 'Approach', id: 'approach' },
  { href: '#estimator', label: 'Estimator', id: 'estimator' },
  { href: '#work', label: 'Work', id: 'work' },
  { href: '#insights', label: 'Insights', id: 'insights' },
]

const U = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  hero: {
    src: U('photo-1466611653911-95081537e5b7', 1800),
    alt: 'Wind turbines on open grassland at dusk',
  },
  approach: {
    src: U('photo-1441974231531-c6227db76b6e', 1400),
    alt: 'Sunlight through a mature forest canopy',
  },
  solar: {
    src: U('photo-1509391366360-2e959784a276', 1200),
    alt: 'Rows of solar panels under a clear sky',
  },
  buildings: {
    src: U('photo-1486406146926-c627a92ad1ab', 1200),
    alt: 'Glass office buildings seen from street level',
  },
  logistics: {
    src: U('photo-1586528116311-ad8dd3c8310d', 1200),
    alt: 'A warehouse aisle stacked with goods awaiting shipment',
  },
  team: {
    src: U('photo-1522071820081-009f0129c71c', 1200),
    alt: 'Colleagues reviewing data together at a table',
  },
}

export const HERO = {
  eyebrow: 'Sustainability consultancy — Austin, Texas',
  headline: 'Know your footprint. Then cut it, line by line.',
  sub: 'Northgrove helps US companies measure their carbon emissions properly, report them credibly, and reduce the ones that matter — in that order. No offsets first. No claims we cannot show the working for.',
  primaryCta: 'Book a consultation',
  secondaryCta: 'Estimate your footprint',
  note: 'A working session, not a sales call. Bring your utility bills if you have them.',
}

export const PROBLEM = {
  eyebrow: 'The problem',
  heading: 'Most corporate climate claims fail at the same place: the numbers underneath them.',
  intro:
    'Regulators, enterprise customers and investors now ask for the same thing — an emissions inventory that holds up to scrutiny. Many companies discover, usually at the worst moment, that theirs does not.',
  points: [
    {
      title: 'Disclosure is no longer optional',
      body: 'Large buyers increasingly require emissions data from suppliers, and US reporting rules keep tightening around what companies must disclose. A spreadsheet assembled the week before a deadline is not a reporting system.',
    },
    {
      title: 'Estimates dressed up as measurements',
      body: 'Spend-based guesses and industry averages have a place in a first pass. Presented as a finished inventory, they unravel under audit — and take the claims built on them down too.',
    },
    {
      title: 'Reductions nobody can prove',
      body: 'Switching a tariff or buying certificates is easy to announce and hard to evidence. Without a measured baseline, a company cannot show what actually changed, or defend the claim that it did.',
    },
  ],
}

export const SERVICES = {
  eyebrow: 'Services',
  heading: 'Four services. One sequence: measure, report, reduce, then say so.',
  items: [
    {
      id: 'accounting',
      title: 'Carbon accounting & ESG reporting',
      summary: 'A defensible Scope 1, 2 and 3 inventory, built from your actual activity data.',
      detail:
        'We collect utility, fuel, travel, procurement and waste data at source, apply current emission factors, and document every assumption. The output is an inventory your finance team can reconcile and an auditor can follow — plus reporting aligned to the frameworks your customers and regulators actually ask for.',
      deliverables: ['Scope 1–3 emissions inventory', 'Documented methods & factor sources', 'Disclosure-ready reporting pack'],
      timeline: '6–10 weeks for a first inventory, then an annual rebuild on the same method.',
      measurement: 'Activity data at source — meter readings, fuel receipts, travel records — each figure traced to its factor and assumption.',
    },
    {
      id: 'strategy',
      title: 'Decarbonization strategy',
      summary: 'A reduction plan ranked by tonnes, cost and feasibility — not by what is easiest to announce.',
      detail:
        'With a real baseline in place, we model reduction levers across energy, fleet, buildings and supply chain, and sequence them into a plan with owners, dates and expected tonnes attached. Targets are set against the baseline we measured, so progress can be checked rather than asserted.',
      deliverables: ['Ranked reduction roadmap', 'Costed measures with expected tonnes', 'Target-setting support'],
      timeline: 'Starts alongside the first report, from week 8; the roadmap itself is sequenced over 1–3 years.',
      measurement: 'Every lever is modelled in expected tonnes against the measured baseline, so progress is checked, not asserted.',
    },
    {
      id: 'energy',
      title: 'Renewable energy transition',
      summary: 'Practical routes off fossil energy: efficiency first, then electrification, then procurement.',
      detail:
        'We assess where energy is actually used, find the waste, and evaluate on-site generation, green tariffs and power purchase agreements on evidence — including what each option does and does not let you claim. Procurement comes last in the sequence, on purpose.',
      deliverables: ['Energy use assessment', 'Electrification & efficiency plan', 'Procurement options appraisal'],
      timeline: 'Assessment in 4–6 weeks; efficiency measures usually land within the first two quarters.',
      measurement: 'Meter and interval data before and after each measure — savings are read off the meter, not the brochure.',
    },
    {
      id: 'supply-chain',
      title: 'Circular supply chains',
      summary: 'Supplier emissions and material loops, worked on with the suppliers you already have.',
      detail:
        'Scope 3 is usually the largest share and the worst data. We help you move key suppliers from spend-based estimates to reported data, and redesign material flows — reuse, repair, take-back, recycled inputs — where the numbers show they matter.',
      deliverables: ['Supplier data programme', 'Hotspot analysis by category', 'Circularity pilot design'],
      timeline: 'Hotspot analysis in the first month; supplier data collection runs category by category over 6–12 months.',
      measurement: 'The share of category emissions based on supplier-reported data — that percentage is the progress metric.',
    },
  ],
}

export const PROCESS = {
  eyebrow: 'How it works',
  heading: 'A fixed sequence, because the order is the credibility.',
  note: 'Each stage depends on the one before it. Skip the measurement and the reporting is guesswork; skip the reporting and the reductions cannot be evidenced. Select a stage to see where it sits in the sequence.',
  steps: [
    {
      title: 'Measure',
      weeks: 'Weeks 1–6',
      body: 'We build the inventory from source data and document the method. You see the working, including the gaps.',
    },
    {
      title: 'Report',
      weeks: 'Weeks 6–10',
      body: 'The inventory becomes reporting your board, customers and regulators can rely on — with limitations stated plainly.',
    },
    {
      title: 'Reduce',
      weeks: 'From week 8',
      body: 'The costed roadmap turns into projects with owners and dates, tracked against the baseline we measured.',
    },
    {
      title: 'Re-measure',
      weeks: 'Annually',
      body: 'Each year the inventory is rebuilt on the same method, so claimed reductions are demonstrated, not declared.',
    },
  ],
}

export const APPROACH = {
  eyebrow: 'Our approach',
  heading: 'Measurement first. Claims last.',
  intro:
    'Our character is simple to state and slower to practise: we would rather help a client publish a smaller number they can defend than a larger one they cannot. That discipline shapes every engagement.',
  principles: [
    {
      title: 'Show the working',
      body: 'Every figure we deliver carries its data source, emission factor and assumptions. If a number cannot be traced, it does not go in the report.',
    },
    {
      title: 'Say what is estimated',
      body: 'Estimates are labelled as estimates, with the plan to replace them with measured data. Uncertainty is stated, not smoothed over.',
    },
    {
      title: 'Reductions before offsets',
      body: 'We do not lead with offset purchases. Residual emissions are addressed only after the reduction roadmap is under way, and are reported separately — never netted silently into the inventory.',
    },
    {
      title: 'No claim without a baseline',
      body: 'If we did not measure the starting point, we will not write the announcement about the improvement. Clients hear this from us early, and in writing.',
    },
  ],
}

export const ESTIMATOR = {
  eyebrow: 'Footprint estimator',
  heading: 'A rough first number, in about a minute.',
  intro:
    'This estimator gives a planning-level range for a small or mid-sized business, using simplified emission factors. It is an estimate — not an inventory, and not a substitute for one. Its job is to show you roughly where your emissions sit, and what to do first.',
  sectors: [
    { id: 'professional', label: 'Professional services / office', perEmployee: 2.8 },
    { id: 'technology', label: 'Technology', perEmployee: 2.4 },
    { id: 'retail', label: 'Retail', perEmployee: 5.1 },
    { id: 'hospitality', label: 'Hospitality & food service', perEmployee: 6.9 },
    { id: 'logistics', label: 'Logistics & warehousing', perEmployee: 10.6 },
    { id: 'manufacturing', label: 'Light manufacturing', perEmployee: 13.8 },
  ],
  factorsNote:
    'Method: operations = employees × sector intensity (t CO₂e per employee per year); electricity = annual kWh × 0.386 kg CO₂e per kWh (US grid average); flights = round trips × 0.42 t CO₂e (average domestic round trip). The range shown is ±30%, reflecting estimation uncertainty.',
}

export const WORK = {
  eyebrow: 'Selected work',
  heading: 'The kinds of engagements we run.',
  intro:
    'Northgrove is a new practice, and we describe our work by type rather than by borrowed logos. These are the engagement shapes we are built for.',
  items: [
    {
      sector: 'Regional logistics operator',
      scope: 'First Scope 1–3 inventory',
      body: 'Fleet fuel, warehouse energy and subcontracted freight measured from source records, replacing a spend-only estimate the company could not defend to its largest customer.',
      image: 'logistics',
    },
    {
      sector: 'Multi-site retailer',
      scope: 'Energy transition programme',
      body: 'Store-by-store energy assessment across an estate, efficiency measures sequenced first, then a procurement appraisal for the remaining load.',
      image: 'solar',
    },
    {
      sector: 'Professional services firm',
      scope: 'Disclosure-ready reporting',
      body: 'An inventory and reporting pack built to answer enterprise client questionnaires with traceable figures instead of approximations.',
      image: 'buildings',
    },
  ],
}

export const INSIGHTS = {
  eyebrow: 'Insights',
  heading: 'Notes on doing this properly.',
  items: [
    {
      title: 'Scope 3 is not a reason to wait',
      meta: 'Methods · 6 min read',
      body: 'Your largest category is your worst data. That is normal, and it is an argument for starting with a labelled estimate — not for leaving it out.',
    },
    {
      title: 'What an auditor actually checks',
      meta: 'Reporting · 8 min read',
      body: 'Traceability beats precision. A figure that can be followed back to a bill, a factor and a stated assumption survives review; a precise-looking one that cannot, does not.',
    },
    {
      title: 'The order of operations for energy',
      meta: 'Energy · 5 min read',
      body: 'Efficiency, electrification, then procurement. Buying renewable energy for a building that wastes a third of it is the most expensive sequence available.',
    },
  ],
}

export const TEAM = {
  eyebrow: 'Team',
  heading: 'A small team, deliberately.',
  intro:
    'Every engagement is led by a principal. We keep the team small so the person who scopes the work is the person who signs the numbers.',
  members: [
    {
      name: 'Maya Lindqvist',
      role: 'Founder & Principal, Carbon Accounting',
      body: 'Fifteen years in energy data and corporate reporting. Leads every inventory and signs every methods statement.',
    },
    {
      name: 'Daniel Reyes',
      role: 'Principal, Decarbonization Strategy',
      body: 'Former operations engineer. Builds the reduction roadmaps and stays involved while they are delivered.',
    },
    {
      name: 'Priya Nair',
      role: 'Senior Consultant, Supply Chains',
      body: 'Works with suppliers on primary data collection and circular material flows, category by category.',
    },
    {
      name: 'Tom Okafor',
      role: 'Consultant, Energy Transition',
      body: 'Building energy assessments, electrification plans and procurement appraisals across commercial estates.',
    },
  ],
}

export const FAQ = {
  eyebrow: 'Questions',
  heading: 'Asked, and answered straight.',
  items: [
    {
      q: 'How long does a first inventory take?',
      a: 'Typically six to ten weeks, depending mostly on how quickly source data — utility bills, fuel records, travel and procurement data — can be gathered from your side. We give a firmer timeline after a short scoping call.',
    },
    {
      q: 'We have no data at all. Can we still start?',
      a: 'Yes. Most first inventories begin with partial records. We measure what exists, estimate the rest with the estimates clearly labelled, and leave you a data-collection routine so the second year is measured, not guessed.',
    },
    {
      q: 'Do you sell carbon offsets?',
      a: 'No. We do not sell offsets and take no commission on them. Where a client chooses to address residual emissions, we help evaluate options — after reductions are under way, and reported separately from the inventory.',
    },
    {
      q: 'Will our numbers survive an audit or a customer review?',
      a: 'That is the standard we build to: every figure traceable to a source, a factor and a documented assumption. We cannot guarantee a third party’s conclusion, but we can guarantee the working is there to be examined.',
    },
    {
      q: 'What does an engagement cost?',
      a: 'It depends on scope — a single-site inventory and a multi-site group programme are different pieces of work. We scope on the consultation call and give a fixed price in writing before any work begins. No hourly meter running.',
    },
  ],
}

export const CONTACT = {
  eyebrow: 'Start',
  heading: 'Start with the measurement.',
  body: 'Book a 30-minute consultation. We will talk through what you are being asked to report, what data you have, and what a first inventory would involve — and tell you plainly if you do not need us yet.',
  cta: 'Book a consultation',
}
