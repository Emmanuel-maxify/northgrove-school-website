# Northgrove School — Website

Concept school website (Lekki, Lagos, ages 3–18), built with **React 18 + Vite**.

## Run locally
```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy on Vercel
The live project is deployed from this repository (framework preset: Vite, build
command `npm run build`, output `dist`) — `vercel.json` is included. Note: pushes
to `main` do not currently auto-deploy (the Vercel project has no GitHub link),
so production deployments are created for the exact commit after each push.

## The concept — "Open Doors"
Every child arrives at a door: the school gate on the first morning, the
classroom door each day, the admissions door a parent knocks on first. Arched
doorways are the site's recurring device — the brand mark (an arch with the
door standing open), arch masks on every photograph, arch details on values
and admissions steps, and the signature Door Finder.

- **Signature interaction — Door Finder (`DoorFinder.jsx`):** a parent picks
  their child's age (native slider, keyboard/touch/screen-reader friendly) and
  the matching door swings open: Clay Door (Early Years, 3–5), Teal Door
  (Primary, 6–11), Violet Door (Secondary, 12–18). The details panel beneath
  always carries the same information (stage, year group, entry point, what to
  bring, next step) and books that stage's visit via Calendly. The swing is
  CSS-only and disabled under `prefers-reduced-motion`.
- **Colour system (semantic roles, all text pairings computed to WCAG AA):**
  midnight navy `#16324f` (primary/dark surfaces, 13.1:1 with white), warm
  ivory `#f8f5ee` (canvas), terracotta `#a83c00` (the single rationed accent —
  CTAs; 6.3:1 with white, 5.8:1 on ivory), ink `#1f2c46`, grey `#4d4d44`
  (7.8:1 on ivory). Door colours carry white text at 7.1–8.3:1 and work as
  text on ivory at 6.5–7.7:1.
- **Type:** Bricolage Grotesque (display — architectural, characterful) +
  Atkinson Hyperlegible (body — designed for low-vision readers, suits
  grandparents). Body text 18.5px; headings are plain single-style statements.
- **Content (standard school conventions):** Head's welcome, Vision/Mission/
  Values, Academics by stage with exam results in context, Admissions (3
  steps, named officer, key dates, fees explained — schedule on request),
  Term Dates, Safeguarding with named DSL, Policies, News, Parent Voices, FAQ.
  No fee tables, stat chips, urgency copy or design meta-commentary.
- **Images:** Nigerian/African pupils and staff (stock photography).
- **Booking:** Calendly — popup widget on every "Book a visit" button and an
  inline Calendly embed in the Visit section, using the owner's own account —
  the "30 Minute Meeting" event type (`https://calendly.com/emmanuelblue123/30min`),
  set as `CALENDLY_URL` in `src/data/content.js`.
- **Motion:** CSS + an IntersectionObserver reveal hook (`src/lib/useReveal.js`);
  content is visible by default and never depends on JavaScript firing.
  No dependencies beyond React.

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
    ├── styles.css              # "Open Doors" design system, organised by section
    ├── data/
    │   └── content.js          # ALL site content: school details, nav, images,
    │                           # stages, stories, term/key dates, news, FAQs, policies
    ├── lib/
    │   ├── calendly.js         # Calendly popup helper with new-tab fallback
    │   └── useReveal.js        # Scroll-reveal hook (no dependency, reduced-motion safe)
    └── components/
        ├── Navbar.jsx          # Utility bar + main nav, active-section highlight,
        │                       # scroll shadow, mobile hamburger menu
        ├── BrandMark.jsx       # Original SVG arch-and-open-door mark (nav + footer)
        ├── Hero.jsx            # Arch-masked photo + three stage doors
        ├── Welcome.jsx         # Head's welcome + Vision/Mission/Values
        ├── DoorFinder.jsx      # Signature interaction: age → a door opens
        ├── JourneyFinder.jsx   # Legacy re-export of DoorFinder (kept for history)
        ├── Academics.jsx       # Stage explorer (tabs) + examination results
        ├── Admissions.jsx      # Steps, fees note, key dates, admissions contact card
        ├── InfoSections.jsx    # TermDates, Safeguarding, News, Faq
        ├── Stories.jsx         # Parent voices tabs
        ├── Visit.jsx           # Calendly inline embed + email/phone alternative
        └── Footer.jsx
```
Rule for future edits: change words/dates/images in `src/data/content.js`;
change a section's layout in its component; change `App.jsx` only to add,
remove or reorder sections.
