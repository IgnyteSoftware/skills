---
name: design
description: Use when designing, restyling, or building user-facing UI, marketing pages, or visual design systems where layout, visual hierarchy, or brand direction matters.
---

# Design

Read the repository's `DESIGN.md` (or `docs/DESIGN.md`, `design/DESIGN-SYSTEM.md`) first;
it outranks this skill. For Ignyte-branded sites or internal tools with no `DESIGN.md`,
start from `references/ignyte-scheme.md`. For a client or standalone product with no
`DESIGN.md`, derive the palette and typography from its domain rather than applying
Ignyte colors, and record lasting system choices using `references/design-md.md`.

Match the weight of design intervention to what the screen does. Our blind multi-model
benchmark showed a sharp split between marketing work and functional apps:

- **Marketing and brand pages** (homepages, landing pages, product launches, polish
  passes): Baseline output tends to be text-heavy, interchangeable, and short on visual
  depth. Build at least one concrete, product-specific graphic, before-to-after diagram,
  or live interactive preview drawn from real domain data so a visitor grasps what the
  product does in one glance. Spend boldness in one signature element and keep the
  surrounding layout quiet and scannable.
- **Product and app UIs** (dashboards, operational consoles, multi-step wizards, mobile
  apps, internal tools): Heavy art-direction themes hurt usability and lost to calm
  native UI in blind reviews. Keep surfaces, chrome, and typography restrained; never
  wrap a functional app in a novelty costume (shipping labels, print posters, road
  signs, felt patches). Put the craft into information hierarchy, tabular figures,
  purposeful micro-visuals (team badges, compact charts, status chips), and complete
  states (selected, loading, inline validation, error summaries, confirmations, honest
  empty states).

Cover the non-negotiables on every screen: readable AA contrast, visible focus rings,
`prefers-reduced-motion` support, and clean layout down to 360px wide.

Before finishing, capture and inspect rendered screenshots (desktop, mobile, and key
interactive states such as validation errors, modals, or detail panels) once fonts and
data settle, and fix any visual or layout defects you see.
