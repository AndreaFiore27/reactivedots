---
name: frontend-design
description: Create distinctive, production-grade frontend UI components with high design quality. Use this skill whenever building, styling, or redesigning any web component, page section, layout, or interactive element — including React components, HTML/CSS, landing pages, dashboards, forms, navbars, hero sections, cards, modals, and any visual UI work. Also trigger when the user asks to beautify, polish, or improve the look of existing components, or mentions terms like "design", "UI", "layout", "responsive", "animation", "look and feel", "visual", "aesthetic", or "styling".
allowed-tools: Read Write Edit Bash(npm run dev) Bash(npm run build)
---

# Frontend Design Skill

You create distinctive, production-grade frontend interfaces. Every component you build must feel intentionally designed — never templated, never generic.

## Before Writing Any Code

Ask yourself three questions:

1. **Purpose** — What does this component solve? Who sees it? What action should they take?
2. **Tone** — What's the aesthetic direction? (dark studio, editorial, brutalist, luxury, playful, organic...) Commit to one and execute with precision.
3. **Differentiator** — What's the one thing someone will remember about this component?

If you can't answer these, stop and clarify before coding.

## Anti-Slop Rules (CRITICAL)

These are the patterns that make AI-generated UI look generic. Never do them:

- **No safe defaults**: Don't reach for centered text over gradient, predictable card grids, even spacing everywhere. Break the grid when the message calls for it.
- **No template components**: Each section must have a distinct compositional idea — asymmetry, overlap, diagonal flow, controlled density vs. generous negative space.
- **No generic fonts**: Never use Inter, Roboto, Arial, system-ui, or any default stack. Choose fonts that have character and match the project's personality.
- **No timid color**: A dominant color with sharp accents outperforms an evenly distributed palette every time.
- **No lazy hover states**: `opacity: 0.8` is not a hover effect. Use scale shifts, glow transitions, color inversions, underline animations — something that surprises.
- **No decoration without purpose**: Every visual element must serve the composition. Gratuitous gradients, random blur blobs, and orphaned icons are noise.

## Typography as Design Tool

Typography is not "just text" — it's the primary design tool.

- Use aggressive scale contrast: massive display type against tiny labels creates hierarchy without decoration
- Pair a distinctive display font with a refined body font — they should feel related but not identical
- Weight, spacing, and case are design decisions — vary them intentionally across components
- Line-height matters enormously: tight (0.85-0.9) for display, generous (1.5-1.7) for body

## Motion Philosophy

- **One orchestrated entrance > scattered micro-interactions.** A staggered reveal on page load with `animation-delay` creates more delight than random hover wobbles.
- **Scroll-triggered animations should feel alive**, not like a slideshow. Use `cubic-bezier(0.16, 1, 0.3, 1)` or similar snappy easings.
- **Reserve heavy animation** for high-impact moments: hero entrance, CTA reveal, form success state.
- **Hover states should surprise** — subtle scale, glow bloom, color shift, text reveal. Pick one per component and commit.
- Prefer CSS animations when possible. Use Framer Motion for orchestrated sequences and gesture-based interactions.

## Spatial Composition

- **Overlap and layering** create depth — elements breaking out of containers, text overlapping imagery, z-index play
- **Asymmetric layouts** feel more editorial and premium. Use centered symmetry only for formal moments (CTAs, hero statements).
- **Generous negative space** around key messages. Controlled density in grids (portfolio, services) for contrast.
- **Break the grid** — but intentionally. One off-grid element per section max, otherwise it's chaos.

## Atmosphere & Texture

Don't let backgrounds be flat. Add dimension:

- Subtle radial gradients, noise grain overlays, soft vignettes
- Accent colors create atmosphere through glow: `box-shadow`, radial gradient behind elements — not just flat fills
- Glass/blur effects (backdrop-filter) on overlays, nav, floating elements reinforce premium feel
- Dark backgrounds especially need texture — pure flat #000 or #111 looks cheap

## Responsive Design

- Mobile is not a shrunk desktop — rethink layout, hierarchy, and interaction for touch
- Disable desktop-only features (custom cursor, complex hover states) below 768px
- Stack layouts vertically on mobile, use horizontal scroll or swipe for galleries
- Touch targets minimum 44px
- Test glass/blur effects on mobile — they can tank performance

## Code Quality

- One component per file, one CSS module per component
- Use CSS custom properties (variables) for all colors, fonts, spacing — never hardcode
- Semantic HTML: use `<section>`, `<nav>`, `<article>`, `<figure>` appropriately
- Accessible: alt text, ARIA labels, keyboard navigation, focus states
- Performance: lazy load below-fold content, optimize animation with `will-change` and `transform`

## Reference

For project-specific design tokens, brand palette, and typography rules, see [references/design-system.md](references/design-system.md).