# Design Skills Benchmark

Formal blind benchmark for evaluating AI design skills (including `ignyte:design`)
across five diverse UI tasks, scored by a human reviewer plus a cross-family panel of
blind AI judges.

## Why this benchmark exists

Trigger evals (`claude plugin eval plugins/ignyte`) check whether a skill fires, not
whether it improves rendered UI. This benchmark measures both:

1. **Rendered quality** across 5 distinct domains (brand invention, dense ops console,
   same-start landing polish, interactive multi-step wizard, mobile-first consumer app).
2. **Auto-trigger reliability & ergonomics** — whether the candidate skill actually
   fired on each test, how many steps it took, and whether it introduced stalls
   (clarifying-question loops, Stop-hook traps, or unwanted repo files).
3. **Fired vs. skipped attribution** — separating a skill's score on runs where it
   actually fired from runs where the model skipped it and fell back to baseline.

## Suite (`prompts.json`)

| Test | Category | What it tests |
|---|---|---|
| `t1` | Open-Ended Brand Invention | Ignyte Software homepage with real copy and zero style hints |
| `t2` | Dense Operational Data UI | Warehouse sortation console (Facility LEX-04) with table + live inspector |
| `t3` | Same-Start Critique & Elevate | Redesigning an identical baseline `/landing` page in `motb-new` |
| `t4` | Interactive Multi-Step Flow | 3-step pool setup wizard with live summary, inline validation, and modal |
| `t5` | Mobile-First Consumer App | `390×844` live game-day bracket picker & standings scaling to `1440×900` |

## Scoring Rubric

Every judge (human and AI) reviews the **same blinded letters (`A`–`F`, independently
shuffled per test)** and ranks their top 2–3 designs per category:

- **Visual Craft & Taste** (`visual_craft`) — typography, contrast, palette restraint, no AI clichés
- **Layout & Hierarchy** (`layout_hierarchy`) — scannability, spacing rhythm, responsive fit
- **Domain Fit & Originality** (`domain_fit`) — authentic to the product/audience, not generic template
- **UX & State Polish** (`ux_polish`) — interactive affordances, error/modal/active states, usability

Points per category: `1st = 3`, `2nd = 2`, `3rd = 1`. Overall test pick: `winner = +3`,
`runner-up = +1.5`. Normalized to `0–100` per judge.

## Running a Benchmark

1. **Run each candidate arm** against all 5 prompts in `prompts.json` on the same base
   model and effort setting, with competing design plugins disabled per workspace.
   Archive screenshots to `<run-dir>/shots/<t1..t5>/<arm-id>/*.png` and record which
   candidate skill actually fired in `<run-dir>/audit.json`.
2. **Generate the blinded showcase & quiz site:**
   ```powershell
   python benchmarks/design-skills/prepare-blind-site.py `
     --shots <run-dir>/shots `
     --arms <run-dir>/arms.json `
     --audit <run-dir>/audit.json `
     --out-blind-maps <run-dir>/blind-maps.json
   ```
3. **Build & serve the quiz site locally:**
   ```powershell
   cd benchmarks/design-skills/report-site
   npm install
   npm run build
   node server.mjs
   ```
   Open `http://localhost:4190` to take the blind quiz yourself. Votes save to
   `report-site/public/reviewers/human.json`.
4. **Run a cross-family blind AI panel** (e.g., Claude Fable, Claude Opus, OpenAI GPT,
   Gemini Neon) using `reviewer-prompt.md`, pointing each judge strictly at
   `report-site/public/blind/` and writing ballots to
   `report-site/public/reviewers/<judge>.json`.
5. **Archive the ballots into `<run-dir>/ballots/` and compute combined scores
   (including Fired vs. Skipped split):**
   ```powershell
   New-Item -ItemType Directory -Force <run-dir>/ballots | Out-Null
   Copy-Item benchmarks/design-skills/report-site/public/reviewers/*.json <run-dir>/ballots/ -Exclude roster.json
   python benchmarks/design-skills/scoring.py <run-dir>
   ```

   To verify against the archived Round 2 baseline instead:
   ```powershell
   python benchmarks/design-skills/scoring.py benchmarks/design-skills/results/2026-12-08-round2
   ```

## Recorded Baselines

- [2026-12-08 Round 2 Baseline](results/2026-12-08-round2/REPORT.md) — 6 public arms × 5 tests,
  judged blindly by Jake + Claude Fable 5.2 + Claude Opus 5.5 + GPT 6.0 Astra + Gemini 4 Neon.
- [2026-12-08 Round 3: `ignyte:design` Head-to-Head](results/2026-12-08-round3-ignyte-design/REPORT.md) —
  tailored `ignyte:design` v1 vs. top 5 Round 2 arms (`#1` overall at `42.9`, `#1` when firing at `42.8`, `5/5` auto-trigger).
- [2026-12-09 Round 5: `ignyte:design` v2.1 Framework](results/2026-12-09-round5-ignyte-design-v21/REPORT.md) —
  four-step design framework (3 surface archetypes, interactive reference discovery, pixel critique pass) vs. `v1` and top 4 public arms (`#1` overall at `51.6` vs. `v1` `32.5` and `Anthropic + Vercel` `30.7`, `5/5` auto-trigger, `73.6` avg items).
- [2026-12-09 Round 6: `ignyte:design` v2.2 Visual Pop](results/2026-12-09-round6-ignyte-design-v22/REPORT.md) —
  multi-role color hierarchy and 3-second scan polish vs. `v2.1` and top 4 public arms (`#1/6` on `t3`, `t4`, `t5` with 7/20 wins; beat or tied `v2.1` on 3 of 4 judges; `5/5` auto-trigger, `77.2` avg items).
