---
name: review
description: Use when reviewing a diff, branch, commit, or PR, running the review loop before a PR, or when the user asks for a sol loop or a council.
---

# Review

Review what you were asked to, including untracked files for work in progress. Read
what the change was meant to do, and the repo's `REVIEW.md` if it has one.

Size the review to the change. For a small or low-risk diff, one reviewer works
through the angles in `references/` as a checklist. A large diff, or one that touches
auth, data, migrations or public endpoints, gets more reviewers: correctness and
security get one each, and one or two more share the other angles the diff reaches
(blast radius, tests, simplicity, migrations, API contracts, dependencies, performance,
design through design-review, accessibility). Each subagent rereads the code and costs
about as much as a fresh session, so don't start one for an angle the diff doesn't
reach. Use a reviewer from another model family wherever you
can; same-model reviewers miss the same things. Start it however the host allows (a
subagent on another model, a delegated task, the other CLI) and name the models in
the report. If no other family is reachable, say the review was single-model.

Report a finding only if it holds up with a `file:line` and the input that breaks it,
and check any you aren't sure of in a fresh context. Reviewers agreeing isn't proof.

Report what survives as Important, Nit or Pre-existing, with where it is, what breaks
and the fix, and report a repeated mistake once with all its places. Say what you
reviewed and what you couldn't check. If nothing turned up, say so.

When you're delivering a change, or were asked for a loop, fix the Important findings,
then have a fresh reviewer look at the updated change with the earlier findings and
what you fixed or declined, and ask it for open findings and changed code only. The
first review is round one. Stop when a round comes back clean or with only nits, or
after three rounds (five when the change touches auth, payments, data or concurrency)
unless the user set a number; later rounds mostly find nits and grow the PR. Whenever
the loop stops with Important findings open, don't ship; say what's open.

Fix each finding with the smallest change, preferring one that deletes or narrows code.
Decline what the change's intent doesn't need, such as rare cases, small performance
costs or extra tests, and list it as a follow-up so the loop doesn't grow the PR. Don't
agree just to end the loop. If a finding is still disputed after two replies, or each
round turns up new Important findings, stop: show both sides and say whether the design
or the size of the change is causing them. If the last fixes went unreviewed, check them
yourself and say so.

A sol loop is this loop with OpenAI's Sol model as the only reviewer, the newest unless
the user names a version. If Sol also wrote the change, add a reviewer from another
family before you publish it. A council is one flagship model from each of three
providers reviewing in parallel, the user's picks if they named them. If a model you
were asked for isn't reachable, say so rather than substituting.
