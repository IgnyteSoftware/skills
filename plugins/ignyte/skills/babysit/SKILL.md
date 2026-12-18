---
name: babysit
description: Monitor a pull request until checks pass and handle feedback received during CI. Use when asked to babysit, watch or monitor a PR. Skip one-time status questions.
---

# Babysit

Watching authorizes inspection and reporting only; respect the task's limits on
edits, pushes, replies, thread resolution and merge. For delivery or merge,
follow [deliver](../deliver/SKILL.md).

## Waiting

Never poll or `sleep`. Use one watcher per PR:

- **One-time status question:** inspect once and report, with no watch.
- **In T3 Code:** handle current feedback first, then call `watch_pull_request`
  with `until: "checks"` for handoff or `until: "merged"` for Full Send. Report
  the PR link, head SHA and pending items before ending your turn. Call
  `unwatch_pull_request` before handing off, blocking or asking.
- **Quiet wake:** end your turn silently when nothing needs action.
- **No watch tool (outside T3 or delegated child):** handle current feedback and
  report the blocker.

## Reviews and CI

- Check live head, base, checks, reviews and threads (retargeting invalidates an
  earlier base's review). Keep older unresolved findings until verified fixed.
  During delivery, apply [review freshness](../deliver/SKILL.md#review-freshness)
  on resume, after pushes and at final readiness. With monitoring-only authority,
  report missing or stale review evidence without starting a review or merging.
- Inspect failed check logs. Fix failures within scope and retry only when
  the evidence points to a transient failure. External pay-per-use PR reviews
  require explicit permission. Delivery includes independent re-reviews within
  the [review skill's billing rules](../review/SKILL.md). Report anything you cannot fix.
- Address agent reviews that arrive before checks pass. Refresh reviews and
  threads when checks turn green to catch feedback received during CI.
  Finish handling those findings even if checks have since passed. Don't
  request or wait for optional PR reviews. Required checks must pass even
  when an agent provides them.
- Verify findings against the code. Batch blocking fixes into one push per round
  (re-verify and re-review first), dismiss false positives with a reason, resolve
  addressed threads and leave disputes open. Stop after three fix rounds
  and report remaining blockers. Ask only if a user decision is needed.
- After each push, confirm required checks pass on the new head and handle feedback
  received during that run.
- During IgnyteSoftware delivery, [update Hub review evidence](../deliver/references/review-records.md)
  on revision or verdict changes and check live coverage at handoff or merge.

## Readiness and handoff

The PR is ready for handoff or merge when it is mergeable (up to date if
policy requires), required checks pass on the current head and blocking threads
are resolved. Report advisory failures without blocking handoff or merge.
If the repo has no CI, note local checks in the PR. Agent reviews
never count as required human approvals.

- **Standalone babysit or Full Stop:** unwatch when ready and report the PR link,
  head, review outcome and any pending human approval.
- **Full Send:** keep watching for required human approval. Recheck readiness
  and address any new blocking findings before merging under repo policy.
  Unwatch and report if blocked.
