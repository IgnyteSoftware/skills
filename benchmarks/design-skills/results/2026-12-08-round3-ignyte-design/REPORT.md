# Design Skills Benchmark — Round 3: `ignyte:design` Head-to-Head (2026-12-08)

- **Base model:** Claude Opus 5.5 (`effort: high`)
- **Arms:** 6 (`ignyte:design` from `feat/design-skill-and-benchmark` pitted head-to-head against the top 5 Round 2 arms: Control, Anthropic + Vercel, Hallmark, Taste Skill, Emil Kowalski)
- **Tests:** 5 blind UI tasks (`t1`–`t5` in `../../prompts.json`), freshly shuffled per test
- **Judges:** 4 independent blind cross-family AI judges — Claude Fable 5.2, Claude Opus 5.5, GPT 6.0 Astra, Gemini 4 Neon

Recompute directly from the archived ballots:

```powershell
python benchmarks/design-skills/scoring.py benchmarks/design-skills/results/2026-12-08-round3-ignyte-design --markdown
```

## Combined AI Panel Leaderboard

| Rank | Skill | AI Panel | Wins | Fired | When Fired | When Skipped | Avg Items |
|---:|---|---:|---:|---|---:|---:|---:|
| **1** | **Ignyte Design (`ignyte:design`)** | **42.9** | 2 | **5/5** | **42.8** | — | **78.0** |
| 2 | Emil Kowalski | 42.7 | 5 | 1/5 | 22.5 | 47.7 | 72.6 |
| 3 | Anthropic + Vercel | 34.2 | 5 | 5/5 | 34.2 | — | 71.6 |
| 4 | Taste Skill | 32.0 | 3 | 3/5 | 20.8 | 48.8 | 120.8 |
| 5 | Control (No Skill) | 25.2 | 5 | — | — | 25.2 | 71.4 |
| 6 | Hallmark | 13.2 | 0 | 5/5 | 13.2 | — | 105.4 |

## Per-Judge Ratings (0–100)

| Skill | Astra 6.0 | Fable | Neon | Opus |
|---|---:|---:|---:|---:|
| **Ignyte Design (`ignyte:design`)** | **52.7** | 28.0 | **48.7** | 42.0 |
| Emil Kowalski | 39.3 | 42.7 | 32.7 | **56.0** |
| Anthropic + Vercel | 30.7 | **50.7** | 38.7 | 16.7 |
| Taste Skill | 28.0 | 34.7 | 42.0 | 23.3 |
| Control (No Skill) | 28.7 | 17.3 | 18.7 | 36.0 |
| Hallmark | 10.7 | 16.7 | 9.3 | 16.0 |

## Key Takeaways

1. **`ignyte:design` finished #1 overall (`42.9`) and #1 when firing (`42.8`)**, beating the next-best consistently triggering skill (`Anthropic + Vercel`, `34.2`) by **+8.6 points** and beating Control (`25.2`) by **+17.7 points**.
2. **100% auto-trigger with zero friction:** Fired `5/5`, `0` clarifying-question stalls, `0` Stop-hook traps, `78.0` average items (within 7 items of Control).
3. **Balanced across marketing AND product UIs:** Placed `#2/6` on `t2` ops console (`58.3`), `#2/6` on `t5` mobile app (`55.8`, winning both Astra and Neon overall), `#2/6` on `t3` MOTB landing polish (`47.5`), `#3/6` on `t1` brand invention (`26.7`, applying the Ignyte marketing scheme + before/after diagrams), and `#4/6` on `t4` wizard (`25.8`) — eliminating the single-digit product-UI collapses seen in heavy art-direction skills.
