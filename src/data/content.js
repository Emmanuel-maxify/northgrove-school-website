// Central content for the Northgrove School website.
// Edit text, images, dates and links here — components only handle layout and interaction.
//
// Northgrove is a fictional demonstration school. All people, dates, figures
// and contact details below are its own consistent placeholder content,
// written to the pattern of professional US independent-school websites
// (see ~/workspace/design-expert-training/12-american-school-website-research.md).

// The owner's own Calendly account (Emmanuel Ayomide) — "30 Minute Meeting" event type,
// used here as the tour-booking route and labelled "Schedule a Tour".
export const CALENDLY_URL = 'https://calendly.com/emmanuelblue123/30min'

export const SCHOOL = {
  name: 'Northgrove School',
  tagline: 'An independent PreK–12 day school',
  location: 'Nashville, Tennessee',
  address: ['Northgrove School', '1200 Northgrove Lane', 'Nashville, TN 37215'],
  phone: '(615) 555-0140',
  phoneHref: 'tel:+16155550140',
  admissionsPhone: '(615) 555-0142',
  admissionsPhoneHref: 'tel:+16155550142',
  admissionsEmail: 'admissions@northgroveschool.org',
  officeEmail: 'office@northgroveschool.org',
  officeHours: 'Monday–Friday, 7:45 a.m. – 4:30 p.m.',
  headOfSchool: 'Dr. Sarah Whitfield',
  directorOfAdmissions: 'Mr. James Okafor, Director of Admission & Financial Aid',
}

export const NAV_ITEMS = [
  { href: '#about', label: 'About', id: 'about' },
  { href: '#divisions', label: 'Divisions', id: 'divisions' },
  { href: '#academics', label: 'Academics', id: 'academics' },
  { href: '#arts-athletics', label: 'Arts & Athletics', id: 'arts-athletics' },
  { href: '#student-life', label: 'Student Life', id: 'student-life' },
  { href: '#admissions', label: 'Admissions', id: 'admissions' },
  { href: '#news', label: 'News & Calendar', id: 'news' },
]

export const PORTALS = [
  { label: 'Parent Portal', href: '#footer-contact' },
  { label: 'Student Portal', href: '#footer-contact' },
  { label: 'Calendar', href: '#news' },
  { label: 'Giving', href: '#giving' },
]

const U = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  hero: {
    src: U('photo-1544717297-fa95b6ee9643', 1600),
    alt: 'A Northgrove student smiling on campus, holding her books',
  },
  head: {
    src: U('photo-1531123897727-8f129e1688ce', 800),
    alt: 'Dr. Sarah Whitfield, Head of School',
  },
  campus: {
    src: U('photo-1541339907198-e08756dedf3f'),
    alt: 'The main academic building on the Northgrove campus',
  },
  arts: {
    src: U('photo-1514320291840-2e0a9bf2a9ae'),
    alt: 'Northgrove students performing in the school orchestra',
  },
  athletics: {
    src: U('photo-1461896836934-ffe607ba8211'),
    alt: 'Northgrove athletes training on the track',
  },
  graduation: {
    src: U('photo-1523050854058-8df90110c9f1'),
    alt: 'Members of the senior class at Commencement',
  },
}

export const FAST_FACTS = [
  { value: '1964', label: 'Founded' },
  { value: '640', label: 'Students, PreK–Grade 12' },
  { value: '8:1', label: 'Student–teacher ratio' },
  { value: '16', label: 'Average class size' },
  { value: '42', label: 'Acre wooded campus' },
  { value: '100%', label: 'Graduates attending college' },
]

// Divisions — Lower / Middle / Upper School, each its own school within the school.
export const DIVISIONS = {
  lower: {
    id: 'lower',
    label: 'Lower School',
    grades: 'PreK – Grade 5',
    head: 'Mrs. Emily Hart, Head of Lower School',
    img: U('photo-1509062522246-3755977927d7'),
    alt: 'Lower School students working together in a classroom',
    intro:
      'The Lower School is built on a simple conviction: children learn best when they are known well and given real work to do. Reading, writing and mathematics are taught carefully and daily; science, Spanish, art, music and physical education are part of every week, not extras.',
    points: [
      'Two teachers in every PreK–Grade 2 classroom; average class size of 14',
      'Daily phonics-based reading instruction and a library at the center of the building',
      'Spanish from Kindergarten; weekly science lab and garden classroom',
      'Entry points: PreK and Kindergarten, with limited places in Grades 1–5',
    ],
    next: 'Most Lower School families begin with a morning tour, when classes are in session.',
  },
  middle: {
    id: 'middle',
    label: 'Middle School',
    grades: 'Grades 6 – 8',
    head: 'Mr. David Chen, Head of Middle School',
    img: U('photo-1577896851231-70ef18881754'),
    alt: 'Middle School students learning together in class',
    intro:
      'Middle School is designed for the years when students change fastest. Every student has an advisor they meet daily, a schedule that balances structure with growing choice, and teachers who teach only this age group — and chose to.',
    points: [
      'Advisory groups of eight, meeting daily; advisory is the first call home',
      'Algebra pathways, laboratory science, and a choice of Spanish, French or Latin',
      'Design and engineering studio, robotics, and an outdoor education week each year',
      'Main entry point: Grade 6, with limited places in Grades 7–8',
    ],
    next: 'Grade 6 applicants spend a visit day with current students in the spring.',
  },
  upper: {
    id: 'upper',
    label: 'Upper School',
    grades: 'Grades 9 – 12',
    head: 'Dr. Rachel Donovan, Head of Upper School',
    img: U('photo-1523240795612-9a054b0db644'),
    alt: 'Upper School students studying together',
    intro:
      'The Upper School is a college-preparatory program with the expectations — and the support — to match. Students choose from more than 90 courses, work closely with faculty advisors, and begin college counseling in Grade 9, four full years before they leave.',
    points: [
      'More than 90 courses, including 18 Advanced Placement courses and a senior Capstone',
      'College counseling begins in Grade 9; one counselor for every 38 seniors',
      'Independent study, global travel, and a required community engagement project',
      'Main entry point: Grade 9, with limited places in Grades 10–11',
    ],
    next: 'Grade 9 applicants interview with a member of the Upper School faculty.',
  },
}

export const ACADEMICS = {
  intro:
    'One curriculum, PreK through Grade 12, planned as a single course of study. What begins with phonics and number sense in the Lower School ends with Advanced Placement courses, independent research and a senior Capstone — with each division building deliberately on the one before.',
  departments: [
    { name: 'English', text: 'Literature and writing in every grade, with a seminar-style discussion program from Grade 7.' },
    { name: 'Mathematics', text: 'From number sense to AP Calculus and Statistics, with placement by readiness, not age alone.' },
    { name: 'Science', text: 'Laboratory science every year from Grade 5; AP Biology, Chemistry, Physics and Environmental Science.' },
    { name: 'History & Social Sciences', text: 'United States and world history, economics, government, and a Grade 11 research seminar.' },
    { name: 'World Languages', text: 'Spanish, French and Latin, with immersion travel in the Upper School.' },
    { name: 'Computer Science & Engineering', text: 'Programming from Grade 6; robotics, design engineering and AP Computer Science.' },
  ],
  collegeCounseling:
    'College counseling at Northgrove is a four-year program, not a senior-year scramble. Counselors meet students from Grade 9, run evening programs for parents on testing and financial aid, and know each senior\u2019s file personally. In the last five years, Northgrove graduates have enrolled at the colleges and universities below, among others.',
  matriculation: [
    'Vanderbilt University', 'University of Tennessee', 'Belmont University', 'Rhodes College',
    'University of Georgia', 'Georgia Tech', 'Duke University', 'Wake Forest University',
    'College of William & Mary', 'University of Virginia', 'Emory University', 'Tulane University',
    'Boston University', 'Northeastern University', 'University of Michigan', 'Oberlin College',
  ],
}

export const ARTS_ATHLETICS = {
  arts: {
    title: 'The Arts',
    text: 'Every Northgrove student makes art and performs. Visual art, orchestra, band, choir and theater run in every division, with three mainstage productions, two gallery exhibitions and more than thirty concerts and performances each year.',
    points: ['Orchestra, band and choir from Grade 4', 'Theater productions in Middle and Upper School', 'A dedicated arts center with gallery space'],
  },
  athletics: {
    title: 'Athletics',
    text: 'Northgrove fields 38 teams in 18 sports across Middle and Upper School. Roughly four out of five students play at least one sport each year, coached by faculty who teach in our classrooms during the day.',
    points: ['18 interscholastic sports, Grades 6–12', 'No-cut policy in Middle School athletics', 'Recent state titles in cross country, swimming and girls\u2019 soccer'],
  },
}

export const STUDENT_LIFE = {
  intro:
    'Students are known here — by their teachers, their advisors and their counselors. That is not a slogan; it is a structure, and it is how we keep students safe, well and ready to learn.',
  items: [
    {
      title: 'Advisory',
      text: 'Every student in Grades 5–12 belongs to an advisory group of eight to ten students with one faculty advisor, meeting daily in Middle School and twice weekly in Upper School. Advisors know their students\u2019 courses, activities and families.',
    },
    {
      title: 'Counseling & Wellness',
      text: 'Two full-time school counselors and a school nurse staff the Wellness Office. Counselors teach a health and human development curriculum, meet students individually, and work with parents and outside providers when a student needs more support.',
    },
    {
      title: 'Campus Safety',
      text: 'A secure single-entry campus during school hours, a staffed front office, background-checked employees and volunteers, and emergency plans reviewed each semester with local first responders. Families are notified of any safety concern through the parent portal and by text alert.',
    },
    {
      title: 'Clubs & Activities',
      text: 'More than forty clubs — robotics, debate, mock trial, student government, service council, literary magazine — meet during the school day, so every student can take part regardless of the ride home.',
    },
  ],
}

export const ADMISSIONS = {
  steps: [
    {
      n: '1', title: 'Inquire',
      text: 'Complete the short inquiry form so we can send you our viewbook, invite you to admission events, and open your application account.',
      action: 'Start an Inquiry',
    },
    {
      n: '2', title: 'Visit',
      text: 'Tour the campus on a school morning, attend an Open House, or meet us at an evening information session. Tours are scheduled online and led by our admission team and student ambassadors.',
      action: 'Schedule a Tour',
    },
    {
      n: '3', title: 'Apply',
      text: 'Submit the online application with teacher recommendations, school records and, for Grades 6–12, ISEE or SSAT scores. Applicants and parents interview with a member of the admission team.',
      action: 'How to Apply',
    },
  ],
  keyDates: [
    { event: 'Application opens', date: 'September 1, 2026' },
    { event: 'Fall Open House', date: 'October 18, 2026' },
    { event: 'Winter Open House', date: 'December 6, 2026' },
    { event: 'Application deadline (all grades)', date: 'January 15, 2027' },
    { event: 'Financial aid application deadline', date: 'January 15, 2027' },
    { event: 'Admission decisions released', date: 'March 10, 2027' },
    { event: 'Enrollment contracts due', date: 'March 24, 2027' },
  ],
  entryPoints: 'Main entry points are PreK, Kindergarten, Grade 6 and Grade 9. Applications for other grades are welcomed and are considered as places become available.',
  tuition: [
    { band: 'Lower School · PreK–Kindergarten', amount: '$24,800' },
    { band: 'Lower School · Grades 1–5', amount: '$27,300' },
    { band: 'Middle School · Grades 6–8', amount: '$29,600' },
    { band: 'Upper School · Grades 9–12', amount: '$31,900' },
  ],
  tuitionNote:
    'Tuition for 2026–27 includes lunch, textbooks, a school-issued device from Grade 5, class trips and field studies. It does not include optional bus transportation, after-school care, or private music lessons.',
  aid: {
    text:
      'Financial aid at Northgrove is need-based. Awards are grants — they are not loans, and they never have to be repaid. Applying for financial aid does not affect an admission decision: the Admission Committee and the Financial Aid Committee work independently.',
    facts: [
      { value: '24%', label: 'of students receive financial aid' },
      { value: '$14,200', label: 'average financial aid grant' },
      { value: '$2.2M', label: 'financial aid budget, 2026–27' },
    ],
    note:
      'Families apply for aid through our secure online aid application by January 15, the same date as the admission application. Aid also applies, at the same percentage, to bus transportation, after-school care and school trips.',
  },
}

export const STORIES = [
  {
    quote: 'By October of freshman year, our daughter\u2019s advisor knew her better than her middle school teachers had in three years. That is why we came, and it is exactly what happened.',
    who: 'Margaret Ellis',
    role: 'Parent, Class of 2028',
  },
  {
    quote: 'The college counselors started with who I am, not where I should apply. I ended up at a school I had never heard of in ninth grade, and it fits me perfectly.',
    who: 'Daniel Osei',
    role: 'Class of 2024',
  },
  {
    quote: 'I teach here because the classes are small enough that no one can hide — including from their own potential. My students would tell you the same.',
    who: 'Ms. Laura Bennett',
    role: 'Upper School English',
  },
]

export const CALENDAR = [
  { date: 'Aug 19, 2026', event: 'First day of school' },
  { date: 'Oct 18, 2026', event: 'Fall Open House (admission)' },
  { date: 'Nov 25–27, 2026', event: 'Thanksgiving break — no classes' },
  { date: 'Dec 18, 2026 – Jan 4, 2027', event: 'Winter break' },
  { date: 'Mar 12–19, 2027', event: 'Spring break' },
  { date: 'May 28, 2027', event: 'Commencement, Class of 2027' },
]

export const NEWS = [
  {
    date: 'November 14, 2026',
    title: 'Robotics team advances to the state championship',
    text: 'The Upper School robotics team placed first in its regional qualifying tournament and will compete at the state championship in February — the program\u2019s third trip in four years.',
  },
  {
    date: 'November 6, 2026',
    title: 'Fall play: Our Town, November 19–21',
    text: 'The Upper School theater program presents Thornton Wilder\u2019s Our Town in the Arts Center. Admission is free for Northgrove families; seating is reserved online.',
  },
  {
    date: 'October 24, 2026',
    title: 'Fifth graders publish the fall issue of The Grove Journal',
    text: 'The Lower School\u2019s student newspaper — reported, written and illustrated entirely by fifth graders — is out, with interviews from the kitchen staff to the Head of School.',
  },
]

export const GIVING = {
  text:
    'Tuition covers most, but not all, of what a Northgrove education costs. The Northgrove Fund — our annual giving program — closes that gap each year and directly supports financial aid, faculty salaries and the programs on this page. Last year, 78% of Northgrove parents contributed, at every level of giving.',
}

export const FAQS = [
  {
    q: 'What are the main entry points, and can we apply for other grades?',
    a: 'PreK, Kindergarten, Grade 6 and Grade 9 are our main entry points. We welcome applications for every grade and fill places in other grades as they become available.',
  },
  {
    q: 'Does applying for financial aid affect admission?',
    a: 'No. Admission and financial aid decisions are made by separate committees. Families who may need aid at any point during their child\u2019s time at Northgrove are encouraged to apply in the first year.',
  },
  {
    q: 'What testing is required?',
    a: 'Applicants to Grades 6–12 submit ISEE or SSAT scores. Younger applicants take part in a classroom visit and a short readiness assessment with our Lower School teachers. There is no testing for PreK.',
  },
  {
    q: 'Do you offer transportation and after-school care?',
    a: 'Yes. Bus routes serve the greater Nashville area, and after-school care runs until 6:00 p.m. for Lower and Middle School students. Financial aid applies to both at the same percentage as tuition aid.',
  },
  {
    q: 'How do parents stay in touch with the school?',
    a: 'Through the parent portal — grades, attendance, calendar, billing and messages from teachers and advisors — and through advisor conferences each fall and spring.',
  },
]

export const POLICIES = [
  { name: 'Student & Family Handbook', note: 'PDF · 2026–27' },
  { name: 'Admission & Financial Aid Policy', note: 'PDF' },
  { name: 'Student Safety & Reporting Policy', note: 'PDF' },
  { name: 'Non-Discrimination Policy', note: 'PDF' },
  { name: 'Accessibility Statement', note: 'Web page' },
]
