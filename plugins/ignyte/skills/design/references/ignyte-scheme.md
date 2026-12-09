# Ignyte Design Scheme

Default visual system for Ignyte Software sites and internal tools when a repository
does not already define its own `DESIGN.md`. Grounded in Ignyte's production brand
(`ignyte.com/design/DESIGN-SYSTEM.md`) and application conventions
(`ignyte-hub/docs/DESIGN.md`).

For standalone consumer products (such as Master of the Bracket) or client-owned
brands, use that product's own `DESIGN.md` or derive a domain-native palette instead of
forcing Ignyte colors.

## Track 1: Ignyte Marketing & Brand

Use for `ignyte.com`, service pages, case studies, landing pages, proposals, and
public documentation portals.

### Palette

| Role | Token | Value | Use |
|---|---|---|---|
| Canvas | `--bg` | `#f7f9fb` | Primary page background |
| Surface | `--surface` | `#ffffff` | Cards and elevated sheets |
| Dark anchor | `--dark-bg` | `#0e1726` | Answer-first heroes, trust bands, closing dark bands |
| Dark surface | `--dark-surface` | `#162338` | Cards and diagrams inside dark bands |
| Primary ink | `--ink` | `#0f172a` | Headings and primary copy on light surfaces |
| Body ink | `--ink-2` | `#334155` | Body prose on light surfaces |
| Muted ink | `--muted` | `#64748b` | Captions, metadata, secondary labels |
| Hairline | `--border` | `#e2e8f0` | Card borders and section dividers |
| Brand orange (light) | `--orange` | `#c25510` | Primary CTA and accent on light surfaces (WCAG AA; hover `#a34608`) |
| Brand orange (dark) | `--orange-brand` | `#ff7d27` | Brand accent on dark surfaces only (never light backgrounds) |
| Steel blue | `--blue` | `#3c729d` | Secondary accent, links, card titles, diagram rails |

### Typography, Geometry & Motion

- **Typeface:** `Figtree` (weights 400–800) for display and body; `ui-monospace`
  (`Cascadia Mono`, `SF Mono`, `Consolas`) for code, IDs, and tabular data.
- **Container:** `1160px` max width for showcase/capability sections; `680–840px`
  single column for reading articles.
- **Surfaces:** `14–20px` radius on marketing cards, `1px solid #e2e8f0` border, subtle
  blue-tinted shadow (`0 10px 30px rgba(60, 114, 157, 0.06)`). On dark anchor bands
  (`#0e1726`), keep dark `#162338` surfaces with subtle rim highlights
  (`rgba(255, 255, 255, 0.08)`–`0.14`) rather than placing stark pure-white cards onto
  dark navy.
- **Motion:** `cubic-bezier(.16, 1, .3, 1)` for CSS transitions or lightweight motion
  primitives (`motion` / `framer-motion`) on interactive hero slices, wrapped in
  `@media (prefers-reduced-motion: no-preference)`.

### Content & Visual Depth

- Lead with the customer's concrete business problem; mention technology stack in a
  "how we build" context rather than the hero headline.
- Choose either a crisp **light editorial hero** (`#f7f9fb` canvas with subtle grid or
  surface depth, generous `#0f172a` Figtree display type, `#c25510` CTA, and a layered
  before-to-after UI transformation visual) or a **dark anchor hero** (`#0e1726` with
  `#ff7d27` accent and `#162338` dark-surface visuals).
- Use `#0e1726` dark anchor bands (owners/trust, closing CTA) between crisp light
  sections (`#f7f9fb` / `#ffffff`) with asymmetric splits so sections hold editorial
  rhythm; keep multi-item galleries grid-balanced (no orphan single-card rows).
- Reuse real Ignyte assets (logos, `Figtree` fonts, real product captures) whenever
  present in the repository, and back hero and capability claims with layered product UI
  vignettes or interactive domain previews instead of generic icon-only filler cards.
- Keep proof honest: never invent fake clients, testimonials, metrics, street
  addresses, or speed multiples.

## Track 2: Ignyte Product & Internal Apps

Use for Ignyte Hub, operational consoles, internal tools, and client line-of-business
web apps when no custom `DESIGN.md` exists.

### Palette & Surfaces

- **Light-first neutral shell:** `#f8fafc` (`slate-50`) canvas, `#ffffff` bordered
  cards (`border: 1px solid #e2e8f0`, `8–12px` radius, minimal shadow), `#0f172a`
  primary text, `#475569` body text, `#64748b` secondary text. (Use dark mode only
  when the domain genuinely benefits from it, such as 24/7 floor telemetry or explicit
  user request.)
- **Typography:** `Inter` / system UI sans for interface copy; `ui-monospace` with
  `font-variant-numeric: tabular-nums` for figures, IDs, timestamps, and table columns.
- **Primary accent:** Restraint first — Ignyte Steel Blue (`#2b6390`) or Indigo
  (`#4f46e5` for Hub-family tools) for the single primary action, active nav state, and
  focus rings. Reserve Ignyte Orange (`#c25510`) for explicit brand CTAs, never large
  fills.
- **Status semantics:** Words carry meaning and color reinforces them — `Neutral`
  (slate), `Success` (green), `Warning` (amber), `Danger` (red).
- **Environment markers (deployed apps):** Keep `Live` quiet (`slate`), `Staging`
  `violet`, and `Development` `teal`. Never reuse violet or teal for status badges.

### Product UI Conventions

- Put dense lists in bordered tables (`tabular-nums`, right-aligned numbers, row
  actions in the final column); use card grids only for non-tabular items.
- Pair headline metrics or compact inline SVG visuals (sparklines, meters, split bars)
  beside their underlying data rather than decorating with empty charts.
- Always design complete states: honest empty states (never fake sample data in real
  apps), inline field errors wired with `aria-invalid` and `aria-describedby`, error
  summaries on multi-field forms, and explicit confirmations for destructive actions.
- Sentence case for headings, labels, and action verbs (*Save changes*, *Clear fault*,
  not *Submit* or *OK*).
