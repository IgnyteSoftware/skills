---
name: verify
description: Checks whether behaviour is safe to ship, how to verify a change and whether a guarantee holds. Exercises the running app and captures UI evidence for PRs. Investigates races, lost updates, retries and starvation even in design questions. Benchmarks and iterates to a performance goal.
---

# Verify

Look for the point where an earlier observation might stop being true.

- If overlapping operations, reordering or interruptions could change the outcome, read
  [statecharts](references/statecharts.md) first, even in read-only reviews and
  investigations. Use `discover` when tracing the cause.
  In a review, check what a restart can observe between side effects, even
  when each individual operation succeeds.
- For a guarantee that something eventually happens, read
  [formal verification](references/formal-verification.md).
- For a straightforward change, exercise the affected path directly.

For advice, plans and read-only reviews, describe the checks without starting
services, changing data or publishing evidence.

For changed application behaviour, start or reuse the repo's development
environment on the revision under test. Run the affected services and configure
an isolated database with representative data where needed. Use a test account
with the affected role. Stay off production.

Walk through the change as the user would. Navigate to the feature in the running
app, use its controls and check the outcome. Reload or reopen to confirm saved
state. For backend changes, exercise the running service through its consumer or
public interface and check the resulting effects. Builds, isolated tests and
mocked screens alone cannot establish that the journey works.

For UI changes, inspect the rendered result with `design`. Capture every visible
change in scratch for `deliver`. A screenshot covers a static change. For a
changed interaction, record the action through its visible result. For a UI fix,
reproduce the failure first and capture the corrected result on the affected
platform. Use safe sample data and inspect captures for sensitive information.

Scale additional checks to the risk. For a fix, replay the original
failure with the same input. For a feature, exercise the intended journey and
the boundary most likely to regress. Reuse evidence that still applies.

For performance work, record the baseline, workload and target. Compare like runs
and iterate while measurements show progress. Report the remaining gap if blocked.

Report what passed, what failed and anything unverified. If a required journey
or capture is blocked, try available safe alternatives, then report the exact
blocker and stop publication unless the user explicitly waives that gap. A failed
required check blocks publication. After a fix, repeat affected checks and
replace stale captures.
