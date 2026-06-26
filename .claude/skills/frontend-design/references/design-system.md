# REACTIVEDOTS Design System Reference

## Color Palette

| Token | Hex | Use |
|---|---|---|
| `--black` | #080809 | Primary background |
| `--void` | #111113 | Section alt background |
| `--space` | #1A1A1D | Cards, surfaces |
| `--graphite` | #26262A | UI elements, containers |
| `--steel` | #3A3A3E | Borders, dividers |
| `--silver` | #8C8C92 | Secondary text, labels |
| `--pearl` | #C8C8CC | Subheadings |
| `--fog` | #E8E8ED | Light backgrounds (rare) |
| `--white` | #F5F5F7 | Primary text (NOT pure white) |
| `--yellow` | #FFD60A | REC accent — the ONLY accent color |
| `--yellow-lo` | rgba(255,214,10,0.08) | Subtle yellow tint |
| `--yellow-mid` | rgba(255,214,10,0.25) | Medium yellow glow |

**Rules:**
- Yellow is used SPARINGLY — accents, dots, CTAs only
- Never use yellow as a full section background (exception: CTA banner)
- Create yellow atmosphere through glow effects (box-shadow, radial gradients), not flat fills
- Never use colors outside this palette

## Typography

| Role | Font Family | Weight | Notes |
|---|---|---|---|
| Display (Logo, H1, campaigns) | Big Shoulders Display | 700-900 | uppercase, letter-spacing 0.01em, line-height 0.84-0.88 |
| Subheadings, CTA, UI | Big Shoulders Text | 400-600 | — |
| Body copy | Barlow | 300-500 | — |
| Labels, metadata | Barlow Condensed | 300-700 | uppercase, letter-spacing 0.2-0.28em, font-size 9-11px |

All fonts via Google Fonts. No other fonts allowed.

## Brand Signatures

- **REC dot**: pulsing yellow dot (#FFD60A) — appears in logo, section headers, loading states, and as a recurring brand motif
- **Glass nav**: starts transparent, gains backdrop-filter: blur(20px) on scroll. "Start a project" CTA always visible in yellow.
- **Custom cursor**: yellow dot that follows mouse with lerp interpolation. Desktop only (disabled < 768px).
- **Scroll reveal**: elements enter with fade-in + translateY(32px), easing cubic-bezier(0.16, 1, 0.3, 1)

## Voice

- Direct. Never blunt.
- Bold with purpose.
- Always in motion.
- Copy in Italian, headlines/section titles in English.

## File Structure Convention

- Component: `src/components/SectionName.jsx`
- Styles: `src/styles/SectionName.module.css`
- Hooks: `src/hooks/useHookName.js`
- Tokens: `src/styles/variables.css` (single source of truth)
- Globals: `src/styles/globals.css`