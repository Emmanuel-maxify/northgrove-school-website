# Northgrove — Sustainability Consultancy Website

Website for Northgrove, a fictional sustainability consultancy based in
Austin, Texas, built with **React 18 + Vite**. All people, engagements,
figures and contact details are the brand's own consistent placeholder
content for this concept site; nothing describes a real company or client.

Northgrove helps US companies measure and cut their carbon footprint and
build credible climate programmes: carbon accounting & ESG reporting,
decarbonization strategy, renewable energy transition, and circular
supply chains. The brand's character is measurement-first credibility —
no greenwashing, estimates labelled as estimates, claims last.

## Design

- **Navbar (owner-directed):** a single minimal row — wordmark left, five
  links, one CTA ("Book a consultation"). Transparent over the hero, then
  a paper/blur background on scroll, with active-section highlighting.
  No utility bar, no portal links, no stacked rows. Mobile: one clean
  menu panel under the same row.
- **Identity:** contour-ring mark (measurement, not a leaf cliché);
  Instrument Serif display + Archivo text; deep forest ink `#132019`,
  warm paper `#f6f3ec`, bone `#eae4d3`, one chartreuse accent `#c9da6b`,
  clay `#9c4416` for small labels. Body text 18.5px / 1.65.
- **Contrast (computed, WCAG AA):** body text on paper 13.4:1; muted
  `#45564b` on paper 7.1:1 (6.2:1 on bone); clay on paper 5.8:1; paper
  on ink 15.2:1; muted-light `#bfcab9` on ink 9.9:1; ink on chartreuse
  11.0:1. Every text pairing passes AA.
- **Signature interaction:** a working carbon-footprint estimator
  (sector, employees, electricity, flights → estimated t CO₂e range,
  breakdown and recommended first steps), clearly labelled as an
  estimate. Arithmetic lives in `src/lib/estimate.js`. Results count up
  as inputs change, with an animated SVG donut of the three sources and
  plain-language equivalents (passenger cars / trees, US EPA factors).
- **Interaction & motion layer:** staggered scroll reveals; animated
  contour rings and a slow drift/parallax in the hero; a services
  explorer showing timeline + measurement detail per service; a
  scroll-driven process progression (sticky heading, advancing rail,
  selectable stages); topic filters on Insights; a reading-progress bar
  and back-to-top control. All CSS/WAAPI — no animation library — and
  everything honours `prefers-reduced-motion`.
- **Booking:** consultations book through the owner's Calendly
  ("Book a consultation") via `src/lib/calendly.js`.

## Structure

- `src/data/content.js` — all content, centralised.
- `src/components/` — one component per section (Navbar, Hero, Problem,
  Services, Process, Estimator, Approach, Work, Insights, Team, Faq,
  Contact, Footer, BrandMark).
- `src/lib/` — Calendly helper, estimator logic, scroll-reveal hook,
  animated-number hook, scroll-effects hook.
- `src/App.jsx` — page assembly only.

## Run

```bash
npm install
npm run dev     # local development
npm run build   # production build to dist/
```
