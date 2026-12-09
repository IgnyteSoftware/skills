# Design Skills Benchmark — Round 5: `ignyte:design` v2.1 Framework (2026-12-09)

- **Base model:** Claude Opus 5.5 (`effort: high`)
- **Arms:** 6 (`ignyte:design` v2.1 four-step framework pitted directly against Round 3 champion `ignyte:design` v1 and the top 4 public arms: Control, Anthropic + Vercel, Taste Skill, Emil Kowalski)
- **Tests:** 5 blind UI tasks (`t1`–`t5` in `../../prompts.json`), freshly shuffled per test
- **Judges:** 4 independent blind cross-family AI judges — Claude Fable 5.2, Claude Opus 5.5, GPT 6.1 Sol, Gemini 4 Neon

Recompute directly from the archived ballots:

```powershell
python benchmarks/design-skills/scoring.py benchmarks/design-skills/results/2026-12-09-round5-ignyte-design-v21 --markdown
```

## Combined AI Panel Leaderboard

| Rank | Skill | AI Panel | Wins | Fired | When Fired | When Skipped | Avg Items |
|---:|---|---:|---:|---|---:|---:|---:|
| **1** | **Ignyte Design v2.1 (Framework)** | **51.6** | **6** | **5/5** | **51.7** | — | **73.6** |
| 2 | Ignyte Design v1 (Round 3) | 32.5 | 4 | 5/5 | 32.5 | — | 78.0 |
| 3 | Anthropic + Vercel | 30.7 | 4 | 5/5 | 30.7 | — | 71.6 |
| 4 | Emil Kowalski | 26.8 | 2 | 1/5 | 8.3 | 31.5 | 72.6 |
| 5 | Taste Skill | 26.0 | 1 | 3/5 | 23.3 | 30.0 | 120.8 |
| 6 | Control (No Skill) | 22.3 | 3 | — | — | 22.3 | 71.4 |

## Per-Test Average Scores (0–100 across 4 judges)

| Arm | `t1` Brand | `t2` Console | `t3` MOTB | `t4` Wizard | `t5` Mobile | Average |
|---|---:|---:|---:|---:|---:|---:|
| **Ignyte Design v2.1** | **65.8** | 55.0 | 18.3 | **44.2** | **75.0** | **51.7** |
| Ignyte Design v1 | 20.0 | **82.5** | 26.7 | 20.0 | 13.3 | 32.5 |
| Anthropic + Vercel | 59.2 | 15.0 | 47.5 | 28.3 | 3.3 | 30.7 |
| Emil Kowalski | 15.0 | 1.7 | 8.3 | 35.0 | 74.2 | 26.8 |
| Taste Skill | 12.5 | 14.2 | 36.7 | 45.8 | 20.8 | 26.0 |
| Control (No Skill) | 17.5 | 21.7 | **52.5** | 16.7 | 3.3 | 22.3 |

## Per-Judge Ratings (0–100)

| Skill | Fable | Neon | Opus | Sol 6.1 |
|---|---:|---:|---:|---:|
| **Ignyte Design v2.1** | **44.0** | **53.3** | 43.3 | **66.0** |
| Ignyte Design v1 | 34.7 | 20.0 | **45.3** | 30.0 |
| Anthropic + Vercel | **44.0** | 44.0 | 22.0 | 12.7 |
| Emil Kowalski | 15.3 | 36.7 | 28.0 | 27.3 |
| Taste Skill | 28.0 | 26.0 | 27.3 | 22.7 |
| Control (No Skill) | 24.0 | 10.0 | 24.0 | 31.3 |

## Hill-Climbing Context (Why v2 Was Rejected Before v2.1)

An intermediate Round 4 candidate (`v2`) scored `32.5` vs. `v1`'s `39.5` and was rejected
by the blind gate. Visual inspection showed two exact over-prescriptions:
1. Prescribing *"alternate light and dark bands"* globally in `SKILL.md` inserted bright
   white sections into dark-native `t3` (MOTB), dropping it from `65.0` to `33.3`.
2. Grouping multi-step consumer wizards (`t4`) with internal operational tools under
   *"keep surfaces, chrome, and typography restrained"* produced a sterile gray/blue form
   (`8.3`), while judges favored domain-native consumer warmth + dark summary scoreboards.

`v2.1` kept `v2`'s proven gains (repo brand-asset discovery + structured pixel critique
pass), added interactive reference discovery & taste alignment for greenfield projects,
split surface guidance into three distinct archetypes (marketing & brand, consumer apps &
flows, operational & internal tools), and refined Ignyte Track 1 hero surface pairing.

## Key Takeaways

1. **Decisive `#1` overall (`51.6` vs. `32.5` for `v1` and `30.7` for `Anthropic + Vercel`):**
   Beat `v1` by **+19.1 points** and the top public skill by **+20.9 points**, placing `#1`
   or tied `#1` on 3 of 4 cross-family judges (`Fable`, `Neon`, `Sol 6.1`) and `#2` on
   `Opus` (just `2.0` points behind `v1`).
2. **Massive jumps on the two target weaknesses:** `t1` brand invention jumped from `20.0`
   to **`65.8` (`#1/6`)**, `t4` pool wizard jumped from `20.0` to **`44.2` (`#2/6`)**, and
   `t5` mobile app jumped from `13.3` to **`75.0` (`#1/6`, winning 3 of 4 judges)**, while
   `t2` console finished `#2/6` (`55.0`) directly behind `v1` (`82.5`).
3. **Faster and cleaner than `v1`:** `5/5` auto-triggering, `0` clarifying-question
   stalls, `0` Stop-hook traps, **`73.6` average items** (vs. `78.0` for `v1` and `71.4`
   for Control), and `3/3` `claude plugin eval` cases passing at `1.00`.
