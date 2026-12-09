# Mobile-First Design Benchmark

Dedicated blind benchmark for evaluating AI design skills (including `ignyte:design` and
`references/mobile-first.md`) exclusively on **phone-primary (`390×844`, tested down to
`360px`)** applications, scored by a human reviewer plus a cross-family panel of blind AI
judges.

See [`benchmarks/design-skills/`](../design-skills/README.md) for the broader web
(marketing + desktop ops + responsive) benchmark suite.

## Why a dedicated mobile suite

Desktop-heavy benchmarks only test mobile as a secondary responsive check, letting
"shrunk desktop web pages" (nested bordered card boxes, cramped centered modals,
tiny tap targets, 4-column KPI strips) slip by. This suite evaluates five genuinely
phone-first workflows across multiple views, interactive bottom sheets, and error states.

## Suite (`prompts.json`)

| Test | Archetype | Primary Screen & Key States (`390×844`) |
|---|---|---|
| `m1` | Live Sports Companion | Office Madness '26 — Games slate, tap-to-pick, Group Standings, My Picks |
| `m2` | Field / Floor Operations | Facility LEX-04 handheld — Priority jam queue, lane diagnostics, safety-interlocked Clear Fault sheet |
| `m3` | Consumer Booking & Checkout | Bluegrass Courts — Date/slot picker, checkout form, inline validation errors, confirm sheet |
| `m4` | Financial / Approval Pocket App | Ignyte Approvals — AI-extracted invoice inbox, variance detail, one-thumb Approve & Post sheet |
| `m5` | Event & Check-In Companion | CheckPoint Mobile — Live schedule timeline, wallet-style attendee QR pass, session check-in sheet |

## Mobile Scoring Rubric

Every judge reviews the **same blinded letters (`A`–`F`, independently shuffled per
test)** across all 3–4 captured phone screens per app and ranks their Top 3 per category:

- **Mobile Visual Craft & Native Feel** (`mobile_craft`) — cohesive mobile grammar,
  inset grouping vs. desktop card-soup, multi-role color pop, zero AI border-stripe tells
- **Thumb Ergonomics & Fit** (`thumb_ergonomics`) — bottom-zone actions/nav, `>=44px`
  tap targets, safe spacing, zero clipping or horizontal overflow down to `360px`
- **3-Second Mobile Scannability** (`hierarchy_clarity`) — instant grasp of live status,
  what needs attention, and what to tap next on a `390px` viewport
- **Interactive States & Sheets** (`flow_states`) — native bottom sheets, active
  selection feedback, inline validation, safety interlocks, tab continuity

Points per category: `1st = 3`, `2nd = 2`, `3rd = 1`. Overall test pick: `winner = +3`,
`runner-up = +1.5`. Normalized to `0–100` per judge, with **Fired vs. Skipped** skill
attribution.

## Running a Mobile Benchmark

1. **Run each candidate arm** against all 5 prompts (`m1`–`m5`) in `prompts.json` on the
   same base model and effort setting, with competing design plugins disabled per
   workspace. Archive screenshots to `<shots>/<m1..m5>/<arm-id>/*.png`, define candidate
   metadata in `arms.json` (`{ "<armId>": { "name": "...", "repo": "...", "baseline": bool } }`),
   and record auto-triggering and item counts in `audit.json`
   (`{ "<m1..m5>": { "<armId>": { "candidateAutoTriggered": bool, "itemCount": int } } }`).
2. **Stage the blinded run directory** (`blind/catalog.json`, shuffled `blind/<m1..m5>/<A..F>/*.png`,
   `blind/grids/m{1..5}_blind.png`, plus `arms.json`, `audit.json`, and `blind-maps.json`
   kept strictly outside `blind/`):
   ```powershell
   python benchmarks/mobile-design/prepare-blind-run.py `
     --shots <shots> `
     --arms <arms.json> `
     --audit <audit.json> `
     --out <run-dir> `
     --seed mobile-bench-r1
   ```
3. **Collect blind ballots** from cross-family AI judges using `reviewer-prompt.md`
   (writing to `<run-dir>/ballots/<judge>.json`, and an optional human judge in
   `<run-dir>/ballots/human.json`).
4. **Score and verify Fired vs. Skipped attribution:**
   ```powershell
   python benchmarks/mobile-design/scoring.py <run-dir> --markdown
   ```

## Recorded Baselines

- [2026-12-09 Round 1 — `ignyte:design` v2.3 Mobile-First Baseline](results/2026-12-09-round1-baseline/REPORT.md) (`69.7` `#1` across 4/4 cross-family judges; `+21.6` over `#2`, `+33.2` over Anthropic + Vercel; `5/5` auto-trigger & `5/5` `mobile-first.md` reads)
