# Design Skills Benchmark — Round 6: `ignyte:design` v2.2 Visual Pop (2026-12-09)

- **Base model:** Claude Opus 5.5 (`effort: high`)
- **Arms:** 6 (`ignyte:design` v2.2 pitted directly against Round 5 champion `ignyte:design` v2.1 and the top 4 public arms: Control, Anthropic + Vercel, Taste Skill, Emil Kowalski)
- **Tests:** 5 blind UI tasks (`t1`–`t5` in `../../prompts.json`), freshly shuffled per test
- **Judges:** 4 independent blind cross-family AI judges — Claude Fable 5.2, Claude Opus 5.5, GPT 6.1 Sol, Gemini 4 Neon

Recompute directly from the archived ballots:

```powershell
python benchmarks/design-skills/scoring.py benchmarks/design-skills/results/2026-12-09-round6-ignyte-design-v22 --markdown
```

## Combined AI Panel Leaderboard

| Rank | Skill | AI Panel | Wins | Fired | When Fired | When Skipped | Avg Items |
|---:|---|---:|---:|---|---:|---:|---:|
| 1 | Ignyte Design v2.1 (Round 5) | 48.3 | 4 | 5/5 | 48.3 | — | 73.6 |
| **2** | **Ignyte Design v2.2 (Visual Pop)** | **42.6** | **7** | **5/5** | **42.7** | — | **77.2** |
| 3 | Emil Kowalski | 27.0 | 2 | 1/5 | 8.3 | 31.7 | 72.6 |
| 4 | Anthropic + Vercel | 26.5 | 3 | 5/5 | 26.5 | — | 71.6 |
| 5 | Taste Skill | 26.0 | 2 | 3/5 | 29.2 | 21.2 | 120.8 |
| 6 | Control (No Skill) | 19.5 | 2 | — | — | 19.5 | 71.4 |

## Per-Test Average Scores (0–100 across 4 judges)

| Arm | `t1` Brand | `t2` Console | `t3` MOTB | `t4` Wizard | `t5` Mobile | Average |
|---|---:|---:|---:|---:|---:|---:|
| **Ignyte Design v2.2** | 11.7 | 10.0 | **63.3** | **59.2** | **69.2** | 42.7 |
| Ignyte Design v2.1 | 46.7 | 62.5 | 49.2 | 16.7 | 66.7 | **48.3** |
| Emil Kowalski | **48.3** | 6.7 | 8.3 | 24.2 | 47.5 | 27.0 |
| Anthropic + Vercel | 26.7 | 38.3 | 18.3 | 49.2 | 0.0 | 26.5 |
| Taste Skill | 33.3 | 5.0 | 49.2 | 37.5 | 5.0 | 26.0 |
| Control (No Skill) | 23.3 | **67.5** | 1.7 | 3.3 | 1.7 | 19.5 |

## Per-Judge Ratings (0–100)

| Skill | Fable | Neon | Opus | Sol 6.1 |
|---|---:|---:|---:|---:|
| **Ignyte Design v2.2** | 50.0 | **57.3** | **49.3** | 14.0 |
| Ignyte Design v2.1 | 26.7 | 46.0 | **49.3** | **71.3** |
| Emil Kowalski | 26.7 | 20.7 | 34.7 | 26.0 |
| Anthropic + Vercel | **52.0** | 16.0 | 23.3 | 14.7 |
| Taste Skill | 15.3 | 40.0 | 13.3 | 35.3 |
| Control (No Skill) | 19.3 | 10.0 | 20.0 | 28.7 |

## Key Takeaways

1. **Solved the monochrome blandness on MOTB (`t3`), Wizard (`t4`), and Mobile (`t5`):**
   `v2.2` finished `#1/6` on all three (`63.3`, `59.2`, `69.2`), won **7 of 20** first-place
   votes (most of any arm), and beat or tied `v2.1` on 3 of 4 judges (`Fable` `+23.3`,
   `Neon` `+11.3`, `Opus` tied `#1`).
2. **Both Ignyte versions dominated public skills by +15 to +21 points:** `v2.1` (`48.3`)
   and `v2.2` (`42.6`) both cleared `Emil Kowalski` (`27.0`), `Anthropic + Vercel`
   (`26.5`), `Taste Skill` (`26.0`), and `Control` (`19.5`), with `5/5` auto-triggering
   and `0` stalls.
3. **Human review takeaways fed directly into `v2.3`:** Even with stronger color pop,
   visual review caught classic AI single-sided border accent stripes (`border-left` /
   `border-top` color bars on cards/quotes/rows) and highlighted the gap between rich
   repo-context designs (`t3`) vs. cold greenfield starts, plus the need for a dedicated
   mobile-first design reference (`references/mobile-first.md`) and standalone mobile
   benchmark suite (`benchmarks/mobile-design/`).
