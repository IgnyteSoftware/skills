---
name: verify
description: Checks whether behaviour is safe to ship, how to verify a change and whether a guarantee holds. Investigates races, lost updates, retries and starvation even in design questions. Benchmarks and iterates to a performance goal.
---

# Verify

Choose the smallest check that could expose a wrong result. Look for the point
where an earlier observation might stop being true.

- If overlapping operations, reordering or interruptions could change the outcome, read
  [statecharts](references/statecharts.md) before choosing a reproduction.
  In a review, check what a restart can observe between side effects, even
  when each individual operation succeeds.
- For a guarantee that something eventually happens, read
  [formal verification](references/formal-verification.md).
- For a straightforward change, exercise the affected path directly.

Reconsider as you learn how the code works. For a fix, replay the original
failure with the same input. For a feature, exercise the intended journey and
the boundary most likely to regress. Reuse evidence that still applies.

For performance work, record the baseline, workload and target. Compare like runs
and iterate while measurements show progress. Report the remaining gap if blocked.

For UI changes, inspect the rendered states with `design` and capture the real app
when proof is needed. Keep evidence in scratch for `deliver`. Report what passed,
what failed and anything unverified. A failed required check blocks publication.
After a fix, repeat the checks it affects.
