---
name: design
description: Designs and restyles user-facing UI, marketing pages and design systems where layout, visual hierarchy or brand direction matters.
---

# Design

The repo's `DESIGN.md` (or `docs/DESIGN.md`, `design/DESIGN-SYSTEM.md`) outranks this
skill. Use the repo's real brand assets, such as logos, fonts, product screenshots and
photography, before making graphics up.

With no `DESIGN.md`:

- Ignyte-branded sites and internal tools start from
  [the Ignyte scheme](references/ignyte-scheme.md).
- For a client or standalone product, choose type, colour and surfaces that fit the
  domain. Use [the DESIGN.md template](references/design-md.md) when documenting
  lasting decisions.

For phone-first screens, see [mobile-first](references/mobile-first.md).
When exploring a new brand or major redesign, show distinct directions if the
choice would change the product. Otherwise follow the brief and use judgement.

## Match the kind of surface

On marketing pages, make the product, benefit and primary action clear at a
glance. Lead with product-specific evidence such as a working example or real
capture. Let the brand guide emphasis and vary section layouts to fit the content.

Consumer flows need clear selection states, contrast for live or urgent information
and controls that are easy to use on a phone.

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

Once fonts and media load, inspect the main interactions at relevant desktop
and mobile sizes. Check that the main action stands out, text and navigation
fit, media loads and the layout holds up with real content. Recheck any fixes.
For implementation, use `verify` and reuse these captures as evidence.
