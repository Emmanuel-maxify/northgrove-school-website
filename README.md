# Northgrove School — Website

Website for Northgrove School, a fictional American independent day school
(PreK–Grade 12, Nashville, Tennessee), built with **React 18 + Vite**.
All people, dates, tuition figures and contact details are the school's own
consistent placeholder content for demonstration, written to the pattern of
professional US independent-school websites. Research basis:
`~/workspace/design-expert-training/12-american-school-website-research.md`
(Harvard-Westlake, Sidwell Friends, Lakeside, Georgetown Day, Phillips Exeter,
Dalton, Finalsite) and playbooks 09–11 in the same folder.

## Run locally
```bash
npm install
npm run dev     # local development
npm run build   # production build to dist/
npm run preview # preview the production build
```

## Structure
- `src/data/content.js` — all content (school details, divisions, academics,
  admissions steps/dates/tuition/aid, calendar, news, FAQs, images).
- `src/components/` — one component per section; `src/App.jsx` only assembles.
- `src/lib/calendly.js` — tour booking via the owner's Calendly
  ("Schedule a Tour" opens calendly.com/emmanuelblue123/30min).
- `src/lib/useReveal.js` — scroll-reveal enhancement; content is visible
  without it and it disables itself under prefers-reduced-motion.

## Design system
- **Pattern, not a concept device:** photography-led hero, utility bar with
  portals/calendar/giving, persistent Inquire / Schedule a Tour / Apply
  actions, divisions (Lower/Middle/Upper), published tuition with financial
  aid, college counseling & matriculation, Fast Facts — as researched.
- **Type:** Source Serif 4 (display) + Public Sans (text), body 18.5px/1.65.
- **Colour:** Northgrove navy #1b2a4a, cardinal #8c1d2f, warm paper #faf8f4.
  All text pairings computed to WCAG AA (see the table in src/styles.css).
- **Signature interaction:** the Division Explorer (Divisions.jsx) — full
  tab semantics with roving tabindex and Arrow/Home/End keys; it serves
  admissions (division, program, entry points, next step, tour booking).
- Retired components (DoorFinder, JourneyFinder, BrandMark) remain as stubs
  because the GitHub snapshot push cannot delete files; nothing imports them.
