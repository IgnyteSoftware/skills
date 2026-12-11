---
name: design
description: Use when designing, restyling, or building user-facing UI, marketing pages, or visual design systems where layout, visual hierarchy, or brand direction matters.
---

# Design

The repo's `DESIGN.md` (or `docs/DESIGN.md`, `design/DESIGN-SYSTEM.md`) outranks this
skill. Use the repo's real brand assets, such as logos, fonts, product screenshots and
photography, before making graphics up.

With no `DESIGN.md`:

- Ignyte-branded sites and internal tools start from
  [the Ignyte scheme](references/ignyte-scheme.md).
- A client or standalone product gets its own visual grammar, decided before building:
  a display and UI typeface pairing, surface and elevation tiers, a palette with a role
  for each colour, and one recurring motif. Without that decision the result is white
  cards on light grey. Record lasting decisions with
  [the DESIGN.md template](references/design-md.md).
- Phone-first screens also follow [mobile-first](references/mobile-first.md).

For a new marketing site, a new brand or a major redesign, with no `DESIGN.md`, the
user present and no direction given, show two or three directions, as live examples
from the same domain or as sketches, and let the user pick before you build. When you
work unattended, the user gave a direction or left it to you, or the screen is a
routine internal one, pick one strong direction that fits the domain.

## Match the kind of surface

What reads as good differs by surface, and the usual failure is the wrong register.

Marketing and brand pages fail by being polite, flat and monochrome. In about three
seconds a visitor should see what the product does, why they should care and the
primary action. Put one product-specific centrepiece above the fold, such as a
before-and-after of the real UI, a live workbench or a real product capture, with
large type and a headline whose punchline is visually highlighted. Give the CTA an accent distinct from the brand's structural colour, and use
a third colour sparingly so proof and differentiators stand out. Keep a dark brand dark
throughout rather than inserting white bands, match the hero visual's surface to its
canvas, and vary section structure so the page
isn't a stack of identical card grids.

Consumer apps and flows need warmth and contrast that come from the domain, clear
selection states, strong contrast on what is live or urgent, and controls that are easy
to use on a phone. Avoid both a novelty
costume and a grey enterprise form.

Operational and internal tools win by being calm and legible: tabular figures, status
that scans, tables that stay visible when a drawer opens, confirmation before
destructive or hardware actions, and honest empty states. Don't theme a working tool as
something else, such as a shipping label or a poster.

## On every screen

Don't mark cards, quotes, alerts or rows with a coloured stripe on one side
(`border-left`, `border-top`); it reads as generated UI. Use surface contrast, tinted
fills, pills, icons, weight or a full 1px border.

Meet AA contrast, visible focus rings, `prefers-reduced-motion`, a clean layout at
360px, complete states (loading, empty, active, error), modals that trap focus and
close on Escape, and inline form validation wired with `aria-invalid` and
`aria-describedby`, with a linked error summary on multi-field forms.

## Look at the rendered result

Once fonts and media have loaded, capture desktop, mobile and the main interactive
states, and look at them. On marketing and consumer screens check the three-second read
first. Then look for one-sided stripes, clipped columns or text, orphan grid rows,
awkward headline or nav wraps, blank lazy-loaded images, clashing surfaces, duplicated
copy and weak contrast. Fix what you find and capture again. For a flagship
marketing page or a major redesign, look at the captures as a harsh first-time visitor
would, or give only the screenshots and the brief to a fresh reviewer that can see
images when the tools allow.
