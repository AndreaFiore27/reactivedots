# REACTIVEDOTS — The Making Studio Website

React 18 + Vite single-page site for REACTIVEDOTS, a premium creative production studio (part of the Simpol. universe). Conversion-oriented: every section drives toward the contact form.

## Commands

```bash
npm install              # install dependencies
npm run dev              # dev server (Vite)
npm run build            # production build
npm run preview          # preview production build locally
```

## Architecture

```
src/
├── components/          # One JSX file per section (Hero, Services, Portfolio, etc.)
├── styles/              # variables.css + globals.css + *.module.css per component
├── hooks/               # useScrollReveal, useCompactNav, useMouseGlow
├── App.jsx              # Assembles all sections in order
└── main.jsx             # Entry point
```

- React 18 + Vite, plain JSX — NO TypeScript
- CSS Modules for component styles, one `variables.css` for global tokens
- NO Tailwind — custom CSS only
- Framer Motion for JS animations, otherwise pure CSS + Intersection Observer
- Lucide React for icons

## Workflow

When building or modifying a component:

1. Read the existing component file and its `.module.css` first
2. Check `variables.css` — use ONLY defined tokens, never hardcode colors or fonts
3. Plan the change, state assumptions, then implement
4. Image placeholders: use styled divs with CSS gradients + text labels — NEVER broken `<img>` tags
5. Test mobile behavior mentally: no custom cursor below 768px, vertical layouts, hamburger menu

When creating a new section:

1. Create `ComponentName.jsx` in `components/`
2. Create `ComponentName.module.css` in `styles/`
3. Import and place in `App.jsx` in the correct scroll order
4. Wire up scroll reveal via `useScrollReveal` hook

## Design Tokens (STRICT — use only these)

```css
/* Backgrounds */
--black: #080809;        /* Primary background */
--void: #111113;         /* Section alt background */
--space: #1A1A1D;        /* Cards, surfaces */
--graphite: #26262A;     /* UI elements, containers */

/* Borders & UI */
--steel: #3A3A3E;        /* Borders, dividers */

/* Text hierarchy */
--silver: #8C8C92;       /* Secondary text, labels */
--pearl: #C8C8CC;        /* Subheadings */
--fog: #E8E8ED;          /* Light backgrounds */
--white: #F5F5F7;        /* Primary text — NOT pure #fff */

/* Accent — single color, use sparingly */
--yellow: #FFD60A;       /* REC accent */
--yellow-lo: rgba(255,214,10,0.08);
--yellow-mid: rgba(255,214,10,0.25);
```

## Typography (STRICT)

| Use | Font | Weight | Style |
|---|---|---|---|
| Logo, H1, campaign headlines | Big Shoulders Display | 700-900 | uppercase, letter-spacing 0.01em, line-height 0.84-0.88 |
| Subheadings, CTA, UI text | Big Shoulders Text | 400-600 | — |
| Body copy, descriptions | Barlow | 300-500 | — |
| Labels, metadata, credits | Barlow Condensed | 300-700 | uppercase, letter-spacing 0.2-0.28em, 9-11px |

Google Fonts only. Never use Inter, Roboto, Arial, or system fonts.

## Brand Voice

- Direct. Never blunt.
- Bold with purpose.
- Always in motion.
- Copy in Italian, section titles/headlines in English.

## Key Patterns
# REACTIVEDOTS — The Making Studio Website

React 18 + Vite single-page site for REACTIVEDOTS, a premium creative production studio (part of the Simpol. universe). Conversion-oriented: every section drives toward the contact form.

## Commands

```bash
npm install              # install dependencies
npm run dev              # dev server (Vite)
npm run build            # production build
npm run preview          # preview production build locally
```

## Architecture

```
src/
├── components/          # One JSX file per section (Hero, Services, Portfolio, etc.)
├── styles/              # variables.css + globals.css + *.module.css per component
├── hooks/               # useScrollReveal, useCompactNav, useMouseGlow
├── App.jsx              # Assembles all sections in order
└── main.jsx             # Entry point
```

- React 18 + Vite, plain JSX — NO TypeScript
- CSS Modules for component styles, one `variables.css` for global tokens
- NO Tailwind — custom CSS only
- Framer Motion for JS animations, otherwise pure CSS + Intersection Observer
- Lucide React for icons

## Workflow

When building or modifying a component:

1. Read the existing component file and its `.module.css` first
2. Check `variables.css` — use ONLY defined tokens, never hardcode colors or fonts
3. Plan the change, state assumptions, then implement
4. Image placeholders: use styled divs with CSS gradients + text labels — NEVER broken `<img>` tags
5. Test mobile behavior mentally: no custom cursor below 768px, vertical layouts, hamburger menu

When creating a new section:

1. Create `ComponentName.jsx` in `components/`
2. Create `ComponentName.module.css` in `styles/`
3. Import and place in `App.jsx` in the correct scroll order
4. Wire up scroll reveal via `useScrollReveal` hook

## Design Tokens (STRICT — use only these)

```css
/* Backgrounds */
--black: #080809;        /* Primary background */
--void: #111113;         /* Section alt background */
--space: #1A1A1D;        /* Cards, surfaces */
--graphite: #26262A;     /* UI elements, containers */

/* Borders & UI */
--steel: #3A3A3E;        /* Borders, dividers */

/* Text hierarchy */
--silver: #8C8C92;       /* Secondary text, labels */
--pearl: #C8C8CC;        /* Subheadings */
--fog: #E8E8ED;          /* Light backgrounds */
--white: #F5F5F7;        /* Primary text — NOT pure #fff */

/* Accent — single color, use sparingly */
--yellow: #FFD60A;       /* REC accent */
--yellow-lo: rgba(255,214,10,0.08);
--yellow-mid: rgba(255,214,10,0.25);
```

## Typography (STRICT)

| Use | Font | Weight | Style |
|---|---|---|---|
| Logo, H1, campaign headlines | Big Shoulders Display | 700-900 | uppercase, letter-spacing 0.01em, line-height 0.84-0.88 |
| Subheadings, CTA, UI text | Big Shoulders Text | 400-600 | — |
| Body copy, descriptions | Barlow | 300-500 | — |
| Labels, metadata, credits | Barlow Condensed | 300-700 | uppercase, letter-spacing 0.2-0.28em, 9-11px |

Google Fonts only. Never use Inter, Roboto, Arial, or system fonts.

## Brand Voice

- Direct. Never blunt.
- Bold with purpose.
- Always in motion.
- Copy in Italian, section titles/headlines in English.

## Key Patterns

- **REC dot**: pulsing yellow dot (#FFD60A) as brand signature — in logo, section headers, animations
- **Glass nav**: transparent initially → backdrop-filter blur(20px) on scroll. CTA "Start a project" always visible in yellow.
- **Custom cursor**: yellow dot following mouse with lerp. Desktop only (disabled < 768px).
- **Scroll reveal**: fade-in + translateY(32px), easing cubic-bezier(0.16, 1, 0.3, 1)
- **Dark atmosphere**: backgrounds are never flat — use subtle radial gradients, noise grain, soft vignettes
- **Yellow usage**: accents, dots, CTAs only. Never as full section background except CTA banner.

## Gotchas

- Mobile (<768px): disable custom cursor, use vertical layouts, fullscreen hamburger menu
- The contact form doesn't submit anywhere — show animated success message on submit
- Portfolio filters: useState for active filter, animate card transitions (Framer Motion or CSS)
- Glass/blur effects: always test against dark backgrounds for correct contrast
- Never import external CSS frameworks or utility libraries
- **REC dot**: pulsing yellow dot (#FFD60A) as brand signature — in logo, section headers, animations
- **Glass nav**: transparent initially → backdrop-filter blur(20px) on scroll. CTA "Start a project" always visible in yellow.
- **Custom cursor**: yellow dot following mouse with lerp. Desktop only (disabled < 768px).
- **Scroll reveal**: fade-in + translateY(32px), easing cubic-bezier(0.16, 1, 0.3, 1)
- **Dark atmosphere**: backgrounds are never flat — use subtle radial gradients, noise grain, soft vignettes
- **Yellow usage**: accents, dots, CTAs only. Never as full section background except CTA banner.

## Gotchas

- Mobile (<768px): disable custom cursor, use vertical layouts, fullscreen hamburger menu
- The contact form doesn't submit anywhere — show animated success message on submit
- Portfolio filters: useState for active filter, animate card transitions (Framer Motion or CSS)
- Glass/blur effects: always test against dark backgrounds for correct contrast
- Never import external CSS frameworks or utility libraries