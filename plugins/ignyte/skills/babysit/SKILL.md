---
name: babysit
description: Monitor a pull request through CI, Macroscope reviews and open threads. Use when asked to babysit, watch or monitor a PR. Skip one-time status questions.
---

# Babysit

Watching authorizes inspection and reporting only; respect the task's limits on
edits, pushes, replies, thread resolution and merge. For delivery or merge,
follow [deliver](../deliver/SKILL.md).

## Waiting

Never poll or `sleep`. Use one watcher per PR:

- **One-time status question:** inspect once and report, with no watch.
- **In T3 Code:** handle current feedback first, then call `watch_pull_request`
  with `until: "merged"` (stays active through reviews after CI passes). Report
  the PR link, head SHA and pending items before ending your turn. Call
  `unwatch_pull_request` before handing off, blocking or asking.
- **Quiet wake:** end your turn silently when nothing needs action.
- **No watch tool (outside T3 or delegated child):** handle current feedback and
  report the blocker.

## Reviews and CI

- Check live head, base, checks, reviews and threads (retargeting invalidates an
  earlier base's review). Keep older unresolved findings until verified fixed.
- **Macroscope bills per use:** let automatic review run; read
  `.macroscope/check-run-agents/*.md` if present before replying.
- Only wait for Macroscope when there is evidence it's active on the repo (a
  `Macroscope` check run on this PR, `.macroscope/` config, a Macroscope
  required check, or Macroscope runs/comments on recent PRs). Otherwise record
  that it isn't active here and don't wait for it.
- When active, confirm Macroscope finished for this diff (check conclusion and
  verdict—e.g. Approvability concludes `NEUTRAL` on `Would Approve`). Summaries
  alone, stale runs, unexcused skips, errors, and budget/run-limit stops don't
  count; accept skips only when provider/rules confirm excluded or unchanged
  scope (never treat a spend or run limit as excluded).
- **Never start a paid trigger without asking:** Full Stop and Full Send don't
  authorize `@macroscope-app review`, rerunning a Macroscope check/job, or adding
  a review-triggering label. Recheck activity to avoid duplicates, and warn if
  `@macroscope-app review` bypasses spend caps.
- Verify findings against the code. Batch blocking fixes into one push per round
  (re-verify and re-review first), dismiss false positives with a reason, resolve
  addressed threads and leave disputes open. Stop after three fix rounds
  and report remaining blockers. Ask only if a user decision is needed.
- Check logs before retrying a flaky CI job. Advisory bots don't block.

## Readiness and handoff

Ready means: mergeable (up to date if policy requires), required checks green
(with no CI, local checks noted in the PR), expected reviews complete for the
current diff, and blocking threads resolved. Bot reviews never count as required
human approvals.

- **Standalone babysit or Full Stop:** unwatch when ready and report the PR link,
  head, review outcome and any pending human approval.
- **Full Send:** stay watching for pending human approval; merge once policy
  allows, or unwatch and report if blocked.
