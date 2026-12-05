# Northgrove School — Website

Concept school website (Lekki, Lagos, ages 3–18), rebuilt with **React + Vite**.

## Run locally
```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy on Vercel
Import this repository in Vercel (framework preset: Vite, build command `npm run build`, output `dist`) — `vercel.json` is included. Every push to `main` can then auto-deploy once the Vercel GitHub integration is installed on the team.

## What's in the site
- **Navbar:** utility bar (admissions phone/email, Safeguarding, Term Dates, Parent Portal), glass main nav with brand mark, active-section highlighting, scroll shadow, and a mobile hamburger menu.
- **Content (standard school conventions):** Head's welcome, Vision/Mission/Values, Academics by stage with exam results in context, Admissions (3 steps, named officer, key dates, fees explained — schedule on request), Term Dates, Safeguarding with named DSL, Policies, News, Parent Voices, FAQ.
- **Images:** Nigerian/African pupils and staff (stock photography).
- **Booking:** Calendly — popup widget on every "Book a visit" button and an inline Calendly embed in the Visit section. Bookings use the owner's own Calendly account — the "30 Minute Meeting" event type (`https://calendly.com/emmanuelblue123/30min`), set as `CALENDLY_URL` in `src/data/content.js`.
- **Type:** Bricolage Grotesque / Newsreader / Karla, body text 18.5px for parent readability.

Content is illustrative/concept content.

## Project structure
```
northgrove-school-website/
├── index.html                  # Vite entry; fonts + Calendly widget assets
├── package.json
├── vite.config.js
├── vercel.json                 # Vercel: framework vite, build npm run build, output dist
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Page assembly only (no content, no logic)
    ├── styles.css              # Global styles, organised by section with comments
    ├── data/
    │   └── content.js          # ALL site content: school details, nav, images,
    │                           # stages, stories, term/key dates, news, FAQs, policies
    ├── lib/
    │   └── calendly.js         # Calendly popup helper with new-tab fallback
    └── components/
        ├── Navbar.jsx          # Utility bar + glass nav, active-section highlight,
        │                       # scroll shadow, mobile hamburger menu
        ├── Hero.jsx
        ├── Welcome.jsx         # Head's welcome + Vision/Mission/Values
        ├── Academics.jsx       # Stage explorer (tabs) + examination results
        ├── Admissions.jsx      # Steps, fees note, key dates, admissions contact card
        ├── InfoSections.jsx    # TermDates, Safeguarding, News, Faq
        ├── Stories.jsx         # Parent voices tabs
        ├── Visit.jsx           # Calendly inline embed + email/phone alternative
        └── Footer.jsx
```
Rule for future edits: change words/dates/images in `src/data/content.js`; change a section's layout in its component; change `App.jsx` only to add, remove or reorder sections.
