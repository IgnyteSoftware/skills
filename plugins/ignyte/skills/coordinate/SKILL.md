---
name: coordinate
description: Use when the user wants several agents to deliver a batch of features, issues, or PRs.
---

# Coordinate

Give each piece that can ship as one PR to one worker in its own worktree, with the
issue, the acceptance criteria, where to stop and the repo's rules. Run as many at once
as the user said, otherwise no more than four, so the machine and the merge queue keep
up. Pieces that touch the same files or the schema go one after another. A worker may
start reviewers, but not more workers. Workers follow the review and pull-requests
skills; merge only if the user said to.

You own what the workers produce, so check each result against the diff, not the
worker's summary. For a fix round or a retry, start a fresh worker with the whole
brief, every later instruction and the last attempt's report and branch. When a piece
keeps failing review, stop it and work out why before retrying.

When it's done, remove the worktrees you created and the branches whose PRs merged;
keep any branch an open PR still needs. Report what merged, what's open and what needs
the user.
