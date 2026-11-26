---
name: coordinate
description: Use when the user wants several agents to deliver a batch of features, issues, or PRs.
---

# Coordinate

Split the work into pieces that can each ship as one PR, and order them by what blocks
what. Start the pieces that are ready, and hold only those that wait on an open product
question until the user settles it.

Give each piece to one implementing agent in its own worktree, with the issue, the
acceptance criteria, where to stop and the repo's rules. Run as many at once as the
user said; otherwise no more than four, so the machine and the merge queue keep up.
Pieces that touch the same files or the schema go one after another. A worker may
start reviewers, but not more workers.

Each worker builds, runs the checks, goes through the review loop (see review) and
opens a PR with proof (see pull-requests). Use the models the user named; otherwise
review with a different model family from the one that built it. Merge only if the
user said to.

Stay the coordinator. You own what the workers produce, so check each result against
the diff, not the worker's summary. For a fix round or a retry, start a fresh worker
with the whole brief, every later instruction and the last attempt's report and
branch. Sort out conflicts between pieces and bring the user only the decisions that
are theirs. When a piece keeps failing review, stop it and work out why before
retrying.

When it's done, remove the worktrees you created and the branches you created whose PRs
merged; keep any branch an open PR still needs. Report what merged, what's open and what
needs the user.
