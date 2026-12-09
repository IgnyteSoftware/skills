# Mobile-First Design Benchmark — Round 1 Baseline (`ignyte:design` v2.3, 2026-12-09)

- **Base model:** Claude Opus 5.5 (`effort: high`)
- **Arms:** 4 (`ignyte:design` v2.3 with `references/mobile-first.md` vs. Control, Anthropic + Vercel, and Taste Skill)
- **Tests:** 5 blind phone-first (`390×844`, verified at `360×780`) workflows (`m1`–`m5` in `../../prompts.json`, 16 screens per arm = 64 screens total), freshly shuffled per app
- **Judges:** 4 independent blind cross-family AI judges — Claude Fable 5.2, Claude Opus 5.5, GPT 6.1 Sol, Gemini 4 Neon

Recompute directly from the archived ballots:

```powershell
python benchmarks/mobile-design/scoring.py benchmarks/mobile-design/results/2026-12-09-round1-baseline --markdown
```

## Combined AI Panel Leaderboard

| Rank | Skill | AI Panel | Wins | Fired | When Fired | When Skipped | Avg Items |
|---:|---|---:|---:|---|---:|---:|---:|
| **1** | **Ignyte Design v2.3 (Mobile-First)** | **69.7** | **11** | **5/5** | **69.7** | — | **77.6** |
| 2 | Taste Skill | 48.1 | 4 | 0/5 | — | 48.2 | 55.0 |
| 3 | Anthropic + Vercel | 36.5 | 2 | 5/5 | 36.5 | — | 67.2 |
| 4 | Control (No Skill) | 35.7 | 3 | — | — | 35.7 | 58.0 |

`ignyte:design` v2.3 auto-triggered on **5/5** mobile prompts and read `references/mobile-first.md` on **5/5** runs. Taste Skill auto-triggered on **0/5** mobile prompts.

## Per-App Average Scores (0–100 across 4 judges)

| Arm | `m1` Sports | `m2` Floor Ops | `m3` Courts | `m4` Approvals | `m5` CheckPoint | Average |
|---|---:|---:|---:|---:|---:|---:|
| **Ignyte Design v2.3** | **96.7** | **96.7** | 33.4 | 58.4 | 63.3 | **69.7** |
| Taste Skill (`0/5` fired) | 38.4 | 50.9 | 49.2 | **87.5** | 15.0 | 48.1 |
| Anthropic + Vercel | 46.7 | 6.7 | **70.8** | 34.2 | 24.2 | 36.5 |
| Control (No Skill) | 8.3 | 35.8 | 36.6 | 10.0 | **87.5** | 35.7 |

## Per-Judge Ratings (0–100)

| Skill | Fable | Neon | Opus | Sol 6.1 |
|---|---:|---:|---:|---:|
| **Ignyte Design v2.3** | **84.7** (4W) | **78.0** (3W) | **63.3** (2W) | **52.7** (2W) |
| Taste Skill | 55.3 (1W) | 46.7 (1W) | 39.3 (1W) | 51.3 (1W) |
| Anthropic + Vercel | 28.0 (0W) | 38.7 (0W) | 32.7 (1W) | 46.7 (1W) |
| Control (No Skill) | 22.0 (0W) | 26.7 (1W) | 54.7 (1W) | 39.3 (1W) |

## Per-Category Averages (0–100 across 4 judges & 5 apps)

| Category | Ignyte Design v2.3 | Taste Skill | Anthropic + Vercel | Control |
|---|---:|---:|---:|---:|
| `mobile_craft` | **83.3** | 45.0 | 41.7 | 30.0 |
| `hierarchy_clarity` | **71.7** | 55.0 | 36.7 | 36.7 |
| `flow_states` | **70.0** | 48.3 | 36.7 | 45.0 |
| `thumb_ergonomics` | **58.3** | 55.0 | 45.0 | 41.7 |

## Key Takeaways

1. **Decisive `#1` across every judge and every rubric category:** `ignyte:design` v2.3
   finished `#1` on all 4 cross-family judges (`Fable`, `Neon`, `Opus`, `Sol 6.1`) and
   `#1` on all 4 rubric dimensions, clearing `#2` by **+21.6 points** (`69.7` vs. `48.1`)
   and beating `Anthropic + Vercel` (`36.5`) and `Control` (`35.7`) by over **+33 points**.
2. **Unanimous 4/4 sweeps on `m1` Sports (`96.7`) and `m2` Floor Ops (`96.7`):** High-contrast
   surface pairing (dark scoreboard/KPI headers over clean daylight inset lists), zero
   single-sided border accent stripes, and realistic confirmation/interlock sheets (such as
   `m2`'s post-restart throughput preview) separated `v2.3` from every other arm. In
   contrast, `Anthropic + Vercel` scored `6.7` on `m2` after applying black-and-yellow
   hazard striping to incident cards.
3. **Clear targets for `v2.4` tuning (`m3`, `m4`, `m5`):**
   - **Thumb-zone sheet dismissal (`m3`, `25.0` on `thumb_ergonomics`, narrowing the suite-wide `thumb_ergonomics` lead to `+3.3`):** On `m3`, `v2.3`
     won `mobile_craft` on Fable and Neon but lost `thumb_ergonomics` and `flow_states`
     because its confirmation bottom sheet only had a top-right `×` dismiss icon (no
     thumb-reachable `Keep editing` / `Cancel` button beneath the primary CTA) and used a
     cramped 4-column time-slot grid.
   - **Row-title preservation (`m4`):** `v2.3` finished `#2` (`58.4`), with a few long
     vendor names truncating on `390px` where `#1` fit all five full names cleanly plus a
     3-way PO/receipt/invoice variance comparison grid.
   - **Now-first schedule folding (`m5`):** `v2.3` finished `#2` (`63.3`, `#1` on Fable),
     trailing Control (`87.5`) mainly because Control collapsed earlier ended sessions
     behind a `"Show earlier today"` disclosure so the live session led immediately.
