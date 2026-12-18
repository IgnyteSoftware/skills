# Hub review evidence

For IgnyteSoftware PR delivery only, use the authenticated ignyte-hub MCP
tools. Keep review evidence in the delivery session even when Hub is offline.
Standalone reviews, status checks and watch-only requests never submit.

After opening a PR or publishing a reviewed revision, compare the live head
and target with the reviewed change. Submit one review_record for that
revision. On resume use review_coverage first and skip an identical report.
Repeat when the verdict or target changes, including an unrelated base advance
cleared under the freshness rules. For a pushed revision awaiting review,
record pending only when the reviewer is known. Record changes_requested
or blocked for findings on that published revision. Never attach results
from local unpublished fixes to the remote head.

Send repository (owner/name), number, headSha, baseBranch, baseSha and
mergeBase (full lowercase SHAs from the reviewed commits). Resolve baseSha
from the target branch tip, and mergeBase with git merge-base of that tip
and headSha. Send the following fields inside evidence:

- authorModel and reviewerModels (an array of actual reviewer model names),
  risk (minimal, standard, elevated or critical) and verdict (pending,
  approved, changes_requested or blocked).
- verification (pending, passed or failed), openFindings and resolvedFindings
  (counts of Important findings). Only report approved after all required
  reviews and verification clear with no open Important findings.
- Optional durationSeconds and costUsd only when measured. Omit unknown
  values. Send no prompts, source, credentials or finding text.

Before handoff or merge, check review_coverage and resolve any discrepancy
against GitHub and the local review. A revision mismatch requires the
freshness check again. Investigate blocked results before proceeding. An
approval cannot clear someone else's block on the same head and target.
Resolve the underlying findings with that reviewer or publish reviewed fixes.
Use review_activity for repository event history and follow up uncovered
PRs with review_coverage. Flag gaps for the repository maintainer in the
handoff. Never post or request reviews without authority.

Hub reports are advisory. They cannot replace local review, verification or
GitHub policy. If tools are missing, access fails or submission is unconfirmed,
report the gap explicitly and continue under the existing delivery safeguards.
Never claim a successful record without confirmation.
