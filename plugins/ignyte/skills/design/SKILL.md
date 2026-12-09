---
name: design
description: Use when designing, restyling, or building user-facing UI, marketing pages, or visual design systems where layout, visual hierarchy, or brand direction matters.
---

# Design

Run a structured four-step design workflow sized to the task:

## 1. Ground the direction

1. Read the repo's `DESIGN.md` (or `docs/DESIGN.md`, `design/DESIGN-SYSTEM.md`) first;
   it outranks this skill.
2. Check the repo for existing brand assets (logos, custom fonts, product screenshots,
   photography) before fabricating graphics; real assets beat synthetic mockups.
3. With no `DESIGN.md`:
   - For Ignyte-branded sites or internal tools, start from `references/ignyte-scheme.md`.
   - For a client or standalone product, derive the palette and typography from its
     domain rather than forcing Ignyte colors, and record lasting decisions using
     `references/design-md.md`.
4. **Reference discovery & taste check (greenfield brands and major redesigns):** When
   starting a new marketing site, consumer brand, or major redesign with no `DESIGN.md`
   and an interactive user guiding the session, look up 2–3 strong live examples in the
   same domain online (or sketch 2–3 distinct visual directions) and ask the user which
   direction they prefer before building the full site. Skip this gate and commit
   decisively to a strong domain-native direction when working autonomously, when the
   user already specified the direction or left it up to you, or on routine internal
   screens.

## 2. Match the surface archetype

Blind multi-model benchmarks showed three distinct visual needs — picking the wrong
register is the top reason skilled models lose reviews:

- **Marketing and brand pages** (homepages, product launches, polish passes): Baseline
  output flattens into repetitive equal-card walls. Lead above the fold with one
  unmistakable, product-specific centerpiece — a layered before-to-after UI
  transformation, live interactive workbench, or real product capture — paired with
  confident typographic scale. Respect the brand's native polarity: keep dark-native
  brands (broadcast sports, developer tools) cohesive on dark surfaces rather than
  inserting jarring white bands, and match hero visual surfaces to their canvas (avoid
  slapping stark white boxes onto dark heroes). Vary section structure (asymmetric
  splits, timelines, comparison tables, balanced galleries with no orphan cards) and
  keep copy scannable.
- **Consumer apps and interactive flows** (sports apps, multi-step setup wizards,
  consumer SaaS): Avoid both novelty costumes and sterile light-gray enterprise forms.
  Give the product tactile, domain-native warmth and contrast (for example, a warm
  editorial canvas paired with a dark scoreboard/live-summary card, team monograms, or
  inline scoring bar charts), crisp selection states, and effortless mobile ergonomics.
- **Operational and internal tools** (consoles, dashboards, line-of-business apps,
  Ignyte Hub): Calm, high-legibility native UI wins. Never wrap functional tools in
  novelty themes (shipping labels, print posters, road signs, felt patches). Focus craft
  on tabular figures, scannable status encoding, zero column clipping when drawers open,
  explicit safety or confirmation interlocks for destructive or hardware actions, and
  honest empty states.

## 3. Cover UI fundamentals

On every screen: readable AA contrast, visible focus rings, `prefers-reduced-motion`
support, clean layout down to 360px wide, complete states (loading, empty, active,
focus-trapped Escape-closable confirmation modals), and inline validation wired with
`aria-invalid`, `aria-describedby`, and a linked error summary on multi-field forms.

## 4. Critique and verify rendered pixels

After fonts and media settle, capture and inspect desktop, mobile, and key interactive
states (validation errors, modals, detail inspectors, active tabs):
- Audit specifically for clipped columns or text, orphan grid rows, awkward headline or
  nav wraps, blank lazy-loaded images, harsh surface clashes, duplicated copy, and weak
  contrast. Fix every defect found and re-capture to confirm.
- For flagship marketing pages or major redesigns, inspect the captures as a harsh
  first-time visitor — or pass only the screenshots and brief to a fresh vision-capable
  reviewer when tools allow — so builder blind spots don't slip through.
