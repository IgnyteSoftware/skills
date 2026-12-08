---
name: review
description: Use when reviewing a diff, branch, commit, or PR, running the review loop before a PR, or when the user asks for a sol loop or a council.
---

# Review

Review what you were asked to, including untracked files for work in progress. Read
what the change was meant to do, and the repo's `REVIEW.md` if it has one.

Use one reviewer from another model family, and name the models in the report. When it
comes from OpenAI or Codex, use GPT 6.1 Sol (`gpt-6.1-sol`). Never pick a GPT 6.2
model, such as 6.2 Sol or 6.2 Astra, unless the user names it for this task. Give the
reviewer [guardrails](references/guardrails.md), which says what counts as a finding.
Split the review across more reviewers only for a council or a large diff that touches
auth, data or migrations.

Report a finding only if it holds up with a `file:line` and the input that breaks it.
Reviewers agreeing isn't proof. Report what survives as Important, Nit or
Pre-existing, with what breaks and the fix, and a repeated mistake once with all its
places.

When you're delivering a change, or were asked for a loop, fix the Important findings,
then give a fresh reviewer the updated change, the earlier findings and what you fixed
or declined, and ask for open findings only. Stop when a round comes back clean or
with only nits, or after three rounds (five for auth, payments, data or concurrency)
unless the user set a number. If Important findings are still open when it stops,
don't ship; say what's open.

Fix each finding with the smallest change. Decline scope the change doesn't need, such
as extra tests or small performance costs, and list it as a follow-up. A wrong result
is never declined because it is rare. If a finding is still disputed after two
replies, stop and show both sides.

A sol loop is this loop with GPT 6.1 Sol as the only reviewer. If Sol also wrote the
change, add a reviewer from another family before you publish it. A council is one
flagship model from each of three providers reviewing in parallel, the user's picks if
they named them. If a model you were asked for isn't reachable, say so rather than
substituting.
