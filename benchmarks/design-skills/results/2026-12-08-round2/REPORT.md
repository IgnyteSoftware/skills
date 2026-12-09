# Design Skills Benchmark — Round 2 Baseline (2026-12-08)

- **Base model:** Claude Opus 5.5 (`effort: high`)
- **Arms:** 6 (Control + 5 public finalists; `jakubkrehel/skills` was eliminated after Round 1 for 0/2 auto-triggers)
- **Tests:** 5 blind UI tasks (`t1`–`t5` in `../../prompts.json`)
- **Judges:** 5 independent blind judges — Jake (human) + Claude Fable 5.2, Claude Opus 5.5, GPT 6.0 Astra, Gemini 4 Neon

Recompute directly from the archived ballots:

```powershell
python benchmarks/design-skills/scoring.py benchmarks/design-skills/results/2026-12-08-round2 --markdown
```

## Combined Leaderboard (50% Human + 50% AI Panel)

| Rank | Skill | 50/50 | Equal Panel | Human | AI Avg | Wins | Fired | When Fired | When Skipped | Avg Items |
|---:|---|---:|---:|---:|---:|---:|---|---:|---:|---:|
| 1 | Emil Kowalski | 42.6 | 41.1 | 45.3 | 40.0 | 1H+4AI | 1/5 | 30.9 | 45.6 | 72.6 |
| 2 | Taste Skill | 38.8 | 38.5 | 39.3 | 38.4 | 1H+5AI | 3/5 | 32.8 | 47.9 | 120.8 |
| 3 | Anthropic + Vercel | 32.2 | 35.5 | 26.7 | 37.7 | 1H+5AI | 5/5 | 32.2 | — | 71.6 |
| 4 | Impeccable | 23.9 | 30.3 | 13.3 | 34.5 | 0H+1AI | 5/5 | 23.9 | — | 122.8 |
| 5 | Hallmark | 22.5 | 18.0 | 30.0 | 15.0 | 1H+1AI | 5/5 | 22.5 | — | 105.4 |
| 6 | Control (No Skill) | 18.2 | 22.0 | 12.0 | 24.5 | 1H+4AI | — | — | 18.2 | 71.4 |

## Per-Test Winners & Auto-Trigger Attribution

| Test | Domain | Human | Fable | Opus | Astra 6.0 | Neon |
|---|---|---|---|---|---|---|
| `t1` | Marketing brand | Anthropic+Vercel *(fired)* | Anthropic+Vercel *(fired)* | Anthropic+Vercel *(fired)* | Anthropic+Vercel *(fired)* | Anthropic+Vercel *(fired)* |
| `t3` | Marketing polish | Hallmark *(fired)* | Hallmark *(fired)* | Taste Skill *(fired)* | Anthropic+Vercel *(fired)* | Taste Skill *(fired)* |
| `t2` | Ops console | Emil *(skipped)* | Control *(base)* | Control *(base)* | Control *(base)* | Control *(base)* |
| `t4` | Setup wizard | Taste *(skipped)* | Taste *(skipped)* | Emil *(skipped)* | Taste *(skipped)* | Taste *(skipped)* |
| `t5` | Mobile app | Control *(base)* | Emil *(skipped)* | Emil *(skipped)* | Impeccable *(fired)* | Emil *(skipped)* |

## Key Findings That Shaped `ignyte:design`

1. **Marketing pages vs. product UIs split sharply.**
   - On marketing/brand pages (`t1`, `t3`), triggered design skills won **10 of 10** judge votes while Control scored `8.3` and `2.5`. Bespoke product-specific visuals (e.g., locked spreadsheet → shared app hero graphic on `t1`; live interactive brackets on `t3`) separated winners from bland text-heavy pages.
   - On functional product/app UIs (`t2`, `t4`, `t5`), **14 of 15** judge votes went to runs where **no design skill fired**. Heavy art-direction skills over-themed functional screens (cardboard shipping labels, manila-paper flyers, varsity felt patches).
2. **Raw leaderboards lie without trigger attribution.** Emil Kowalski (`42.6`) and Taste Skill (`38.8`) ranked #1 and #2 only because they skipped 4/5 and 2/5 tests respectively (`45.6` and `47.9` when skipped vs. `30.9` and `32.8` when fired).
3. **Hooks and multi-turn ceremonies hurt ergonomics.** Taste Skill's Stop-hook trapped `t1` in a 264-item loop; Impeccable paused for clarifying questions on 2/5 runs and still scored lowest with the human judge (`13.3`, 0 test wins).
4. **Tailored `ignyte:design` design decisions:**
   - Respect repo `DESIGN.md` first; default Ignyte work to `references/ignyte-scheme.md` (derived from `ignyte.com` + `ignyte-hub`).
   - Push visual depth and domain-specific graphics on marketing/brand work, while enforcing calm product-mode restraint (zero novelty costumes, complete interactive states, tabular clarity) on dashboards, forms, and mobile apps.
   - Keep zero hooks, zero forced ceremony files, and lightweight screenshot verification.
