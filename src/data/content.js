// Central content for the Northgrove School website.
// Edit text, images, dates and links here — components only handle layout and interaction.

// The owner's own Calendly account (Emmanuel Ayomide) — "30 Minute Meeting" event type.
export const CALENDLY_URL = 'https://calendly.com/emmanuelblue123/30min'

export const SCHOOL = {
  name: 'Northgrove School',
  location: 'Lekki, Lagos',
  address: ['Northgrove School', '14 Grove Lane, Lekki Phase 1', 'Lagos, Nigeria'],
  admissionsPhone: '+234 700 000 0000',
  admissionsPhoneHref: 'tel:+2347000000000',
  admissionsEmail: 'admissions@northgrove.edu.ng',
  safeguardingEmail: 'safeguarding@northgrove.edu.ng',
  officeHours: 'Monday to Friday, 8.00am – 4.30pm',
  admissionsOfficer: 'Miss Funke Alabi, Admissions Officer',
}

export const NAV_ITEMS = [
  { href: '#welcome', label: 'Welcome', id: 'welcome' },
  { href: '#doors', label: 'Open a Door', id: 'doors' },
  { href: '#academics', label: 'Academics', id: 'academics' },
  { href: '#admissions', label: 'Admissions', id: 'admissions' },
  { href: '#dates', label: 'Term Dates', id: 'dates' },
  { href: '#safeguarding', label: 'Safeguarding', id: 'safeguarding' },
  { href: '#news', label: 'News', id: 'news' },
]

// Nigerian / African pupils and staff (stock photography)
export const IMAGES = {
  hero: {
    src: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&w=1200&q=80',
    alt: 'A Northgrove pupil smiling, holding her school books',
  },
  head: {
    src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80',
    alt: 'Mrs Adaeze Okonkwo, Head of School',
  },
}

export const STAGES = {
  early: {
    label: 'Early Years · 3–5',
    title: 'Early Years',
    door: 'The Clay Door',
    img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80',
    alt: 'Young Nigerian children learning together in an Early Years classroom',
    text: 'A gentle, play-rich start to school life, following the Early Years Foundation Stage approach within the Nigerian context.',
    list: [
      'Classes of no more than 16, each with a teacher and assistant',
      'Daily phonics, stories, music and outdoor learning',
      'A settling-in programme for children and parents in the first term',
    ],
  },
  primary: {
    label: 'Primary · 6–11',
    title: 'Primary',
    door: 'The Teal Door',
    img: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1200&q=80',
    alt: 'Primary pupils in class, hands up to answer a question',
    text: 'Strong foundations in literacy and numeracy, a broad curriculum, and the confidence that comes from being known well.',
    list: [
      'Daily reading and a well-stocked library at the heart of the school',
      'French from age 5; coding, chess and robotics from Primary 3',
      'Class teachers who stay with their class for two years',
    ],
  },
  secondary: {
    label: 'Secondary · 12–18',
    title: 'Secondary',
    door: 'The Violet Door',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    alt: 'Secondary students studying together',
    text: 'Scholarship with a human face: excellent examination outcomes, close mentoring, and preparation for university and life beyond school.',
    list: [
      'WAEC and BECE, with selected IGCSE subjects',
      'One-to-one mentoring for every pupil from SS1',
      'University and careers guidance beginning in SS2',
    ],
  },
}

// Door Finder — maps a child's age to a stage, entry point and next step.
// Ages and stage names mirror STAGES above; nothing here adds new claims.
export const AGE_GUIDE = [
  {
    ages: [3, 4, 5], stage: 'early', year: 'Nursery – Reception',
    entry: 'September entry, with settling-in visits in the preceding June.',
    next: 'Book a visit and bring your child — Early Years tours run on ordinary mornings so you can see play and phonics as they happen.',
    bring: 'Birth certificate and immunisation record (copies are fine at this stage).',
  },
  {
    ages: [6, 7, 8, 9, 10, 11], stage: 'primary', year: 'Primary 1 – Primary 6',
    entry: 'September entry; mid-year places are offered where a class has space.',
    next: 'Book a visit, then apply — your child spends a taster morning with their year group and completes a short, age-appropriate assessment.',
    bring: "Copies of your child's last two school reports, where available.",
  },
  {
    ages: [12, 13, 14, 15, 16, 17, 18], stage: 'secondary', year: 'JSS 1 – SS 3',
    entry: 'Main entry at 11+ and 13+ (see key dates); other years where places allow.',
    next: 'Book a visit, then apply — assessment days run in January and offers are issued in February for the following September.',
    bring: "Copies of your child's last two school reports and a character reference from their current school.",
  },
]

export const STORIES = [
  {
    label: 'The Okafor family',
    quote: '“Our daughter ran towards the gate on her second day. The teachers knew her name, her class teacher knew her worries — we felt part of the school within a week.”',
    who: 'Chiamaka Okafor',
    role: 'mother of a Primary pupil',
  },
  {
    label: 'Mrs Adeyemi',
    quote: '“They noticed my son was coasting before I did, and responded with harder work and a chess club — not a label. That is a school paying attention.”',
    who: 'Mrs Adeyemi',
    role: 'mother of a Secondary pupil',
  },
  {
    label: 'The Bello family',
    quote: '“Two children, seven years. The school knows our family, and our children know themselves. We could not ask for more.”',
    who: 'The Bello family',
    role: 'parents of two Northgrove pupils',
  },
]

export const TERM_DATES = [
  { term: 'First Term', begins: 'Mon 14 Sep 2026', ends: 'Fri 11 Dec 2026' },
  { term: 'Second Term', begins: 'Mon 11 Jan 2027', ends: 'Fri 26 Mar 2027' },
  { term: 'Third Term', begins: 'Mon 19 Apr 2027', ends: 'Fri 9 Jul 2027' },
]

export const KEY_DATES = [
  { event: 'Autumn Open Morning', date: 'Sat 17 Oct 2026' },
  { event: 'Applications close (11+ and 13+)', date: 'Fri 27 Nov 2026' },
  { event: 'Assessment days', date: 'Jan 2027' },
  { event: 'Offers issued', date: 'Feb 2027' },
]

export const NEWS = [
  {
    date: '17 October 2026',
    title: 'Autumn Open Morning',
    text: 'Tour the school, meet the Head and our teachers, and see lessons in progress. Booking is through Calendly.',
  },
  {
    date: '28 November 2026',
    title: 'Inter-House Music Festival',
    text: 'Our four houses — Iroko, Mahogany, Teak and Ebony — compete in the annual festival at the school hall.',
  },
  {
    date: '5 December 2026',
    title: 'Carol Service',
    text: 'Families are warmly invited to our end-of-term carol service and prize-giving.',
  },
]

export const FAQS = [
  {
    q: 'Do you offer school transport?',
    a: 'Yes. Supervised bus routes serve Lekki Phase 1 and 2, Ikoyi, Victoria Island and Ajah, with a trained escort on every bus.',
  },
  {
    q: 'Which curriculum and examinations do you follow?',
    a: 'We teach the Nigerian curriculum, enriched with Cambridge Checkpoint assessments in Primary and Secondary. Pupils sit BECE and WAEC examinations, and a small number also take IGCSE subjects.',
  },
  {
    q: 'Can my child join mid-year?',
    a: 'Where a place is available, yes. Mid-year entrants are paired with a buddy family and reviewed with parents after their first three weeks.',
  },
  {
    q: 'How do I obtain the fee schedule?',
    a: 'The current fee schedule is included in the prospectus pack and is available on request from the Admissions Office (admissions@northgrove.edu.ng).',
  },
  {
    q: 'Is there a parent portal?',
    a: 'Yes. Enrolled parents use the portal for reports, attendance, fee payments, the school calendar and messages from teachers.',
  },
]

export const POLICIES = [
  { name: 'Safeguarding & Child Protection Policy', note: 'PDF · reviewed Sep 2026' },
  { name: 'Admissions Policy', note: 'PDF' },
  { name: 'Behaviour & Anti-Bullying Policy', note: 'PDF' },
  { name: 'Complaints Policy', note: 'PDF' },
  { name: 'Health & Safety Policy', note: 'PDF' },
]
