# Mobile-First Design Language

Use this reference alongside `SKILL.md` when designing or building phone-primary web
apps, PWAs, or native mobile flows (`390×844` baseline, verified down to `360px` wide).
Desktop web layouts shrunk to 390px feel cramped and web-wrapper-like; design for one
thumb first, then scale up cleanly.

## 1. Thumb-Zone Architecture & Navigation

- **Primary navigation in the bottom third:** Use a clean bottom tab bar with 3–5
  labeled destinations (icon + short label), `>= 44×44px` tap targets (`52–60px` row
  height for primary selectable rows), `>= 8px` gap between interactive controls, and
  `env(safe-area-inset-bottom)` padding so home indicators never collide with taps.
- **Sticky action bars & bottom sheets:** Pin primary flow actions (Confirm, Book,
  Approve, Launch) to the bottom thumb zone rather than hiding them at the bottom of a
  long scroll. Use native-style **bottom sheets** (top grab handle, rounded top corners,
  dimmed backdrop, Escape + backdrop dismiss) for confirmations, filters, and detail
  drawers instead of cramped centered modals or tiny browser dropdowns.
- **Compact top chrome:** Keep top bars slim (`48–56px`) with at most one title/context
  anchor and one trailing utility control; avoid multi-row headers or marketing banners
  that push the core app below the fold.

## 2. Native Surface Rhythm (Avoid Card Soup)

- **Edge-to-edge inset grouping over nested boxes:** Do not wrap every row and section
  in bordered boxes inside bordered containers. Use full-bleed or `16px`-inset grouped
  lists separated by `1px` hairlines (like Apple Sports, Linear Mobile, or Stripe
  Mobile), and reserve elevated or high-contrast cards strictly for focal objects (live
  games, active work orders, pending approvals, featured passes).
- **No single-sided border accent stripes:** Never mark alerts, urgent rows, or cards
  with thick `border-left` or `border-top` color bars. Use full-surface polarity shifts
  (for example, a dark live-scoreboard card against a warm light canvas), subtle tinted
  fills, crisp status pills, or leading icon badges.
- **16px outer gutter, 12–16px vertical rhythm:** Keep horizontal padding consistent
  (`16px` standard; `12px` minimum at `360px`). Never pack 3- or 4-column desktop KPI
  strips onto a phone; use a 2-column summary grid or a tight horizontal metric ribbon.

## 3. 390px Typography, Color Pop & Scannability

- **3-second mobile scan:** A user glancing at a phone while walking should grasp live
  status, what needs action, and what to tap within 3 seconds. Put the single most
  urgent signal (live score, pending approval total, next lock countdown, jammed lane)
  in high-contrast focal type right below the compact header.
- **Multi-role color hierarchy:** Keep chrome quiet so focal elements pop unmistakably
  — pair the base neutral/warm surface with one strong primary action color and
  high-contrast semantic/tertiary markers (live red/orange pulse, gold/amber urgency or
  upsets, green confirmed/won states).
- **Tabular figures & two-line discipline:** Use `font-variant-numeric: tabular-nums`
  for scores, prices, counts, and timestamps. Keep list rows scannable (max 2–3 data
  points per row) with clean truncation and zero vertical text-collision or mid-word
  wrapping at `360px`.
- **Horizontal rails:** If filter chips scroll horizontally, contain overflow strictly
  inside the chip rail (never on `body`) with a subtle trailing edge fade, and never
  bury primary navigation off-screen.

## 4. Complete Mobile States & Desktop Promotion

- **Tactile feedback:** Give tap-to-pick rows, segmented controls, and toggle switches
  clear active/selected visuals (filled check, border/surface shift, subtle press scale
  wrapped in `prefers-reduced-motion`) and concise undo/confirmation toasts positioned
  above the bottom tab bar.
- **Honest states:** Design clear loading skeletons, empty states with reset actions,
  inline field errors visible above the keyboard/CTA bar, and explicit safety
  confirmations for destructive or irreversible actions.
- **Responsive desktop scaling (when applicable):** Promote the bottom tab bar into a
  clean left sidebar or top navigation bar, move bottom sheets into split detail panels
  or centered dialogs, and use balanced multi-column grids rather than stretching phone
  cards across 1440px.

## 5. Mobile Capture & Verification Checks

- Inspect rendered captures at **`390×844`** and **`360px`** across the primary screen,
  secondary tab, active selection/error state, and open bottom sheet.
- Watch specifically for: horizontal page overflow (`scrollWidth > clientWidth`), fixed
  bottom bars stamped mid-page in full-page screenshots, clipped badges or button text
  at `360px`, sticky footers overlapping form inputs, and sub-44px tap targets.
