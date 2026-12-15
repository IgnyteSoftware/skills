---
name: discover
description: Investigates why a workflow gives the wrong result, including when a rule changes between opening a form and saving it. Audits applications for business logic errors even without a known bug. Traces intermittent failures, blast radius, dependencies, costs and tradeoffs.
---

# Discover

For an open-ended search for incorrect behaviour across a product or feature,
read [application logic audits](references/application-logic-audit.md) first.
For a specific symptom or proposed change, start at the affected path below.

When earlier events affect a later decision, read
[state modelling](references/state-modelling.md) before tracing the paths.
If replaying or reordering events can silently corrupt a result, load `verify`
before deciding how to reproduce it. In Claude Code call `Skill(ignyte:verify)`.
Keep the investigation within scope.

Start from the behaviour the user cares about. Reproduce it or find the path that
produces it. Follow actual callers, writes and downstream consumers across project
boundaries. Check who still relies on the old behaviour during rollout or rollback.

Find the assumption that would change the decision if it were wrong. Try to
disprove it with real data or an isolated run through the affected caller.
Distinguish observed facts from assumptions you couldn't check.

For a decision, compare viable options against the same evidence. State assumptions
behind cost or performance figures and what would change the recommendation.
Report the affected areas, the smallest viable change and how to prove it works.
For an investigation alone, stop there. When implementation was requested, carry the
findings into the change without waiting for approval of a separate plan.
