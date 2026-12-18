---
name: review
description: Reviews changes for correctness, including a change described in prose, pasted code, uncommitted changes, diffs, branches and PRs. Runs independent review loops and councils.
---

# Review

A delegated reviewer reports to the caller and never starts another review.
A standalone review reports findings only. For Full Stop, Full Send or a request
to push, open a PR or merge, load `deliver` immediately unless already loaded.
Run the delivery review loop and resume delivery after it clears. In Claude Code
call `Skill(ignyte:deliver)` so the review respects the publication boundary.

When an interruption between side effects or a concurrent operation could
change the outcome, load `verify` before giving a verdict. In Claude Code
call `Skill(ignyte:verify)`. Checking the order of events doesn't require edits.

Review what you were asked to, including untracked files for work in progress. Read
what the change was meant to do, and the repo's `REVIEW.md` if it has one.
For delivery, [classify risk](references/risk.md) before selecting reviewers
and again when scope changes. Apply its reviewer count and repository rules.

Use a fresh, independent context for each reviewer. Unless the developer specifies a model,
prefer Claude Fable for Codex changes and Codex for Claude or Gemini changes.
If unavailable, choose any available cross-family reviewer. Count the actual model family,
even when two providers have different names. Name the models in the report.

Use the host's supported delegation mechanism. Prefer included subscription
usage, including Codex via ChatGPT (Codex Sub). Check the selected provider's
session and quota before dispatch. For local Codex CLI, `codex login status`
must report ChatGPT to qualify. Treat exhausted sessions and unconfirmed
billing routes as unavailable. Metered API use and credit purchases require
explicit authorization, including on the first review and retries.

Give the first reviewer the original request, acceptance criteria, complete
change against the target, relevant code and repo rules, verification
requirements and [guardrails](references/guardrails.md). Keep the author's
rationale, verdict and other reviewers' conclusions out of the initial brief.
Use a clean context without inherited discussion. For a large diff touching auth, data or
migrations, split the work if needed.

Report a finding only if it holds up with a `file:line` and the input that breaks it.
Reviewers agreeing isn't proof. Report what survives as Important, Nit or
Pre-existing, with what breaks and the fix, and a repeated mistake once with all its
places.

Challenge the assumption behind the author's proof. If history changes the
outcome, check for missing transitions and compare the model's atomic steps
with real writes and awaits. Confirm a failing path against the code before
reporting it.

When delivering a change or asked for a loop, make the smallest fix for each
Important finding. Use `verify` to check the fix, then give a fresh reviewer the
updated change, earlier findings and what you fixed or declined. Ask for open
findings only. Stop when a round comes back clean or with only nits, or after
three rounds (five for auth, payments, data or concurrency) unless the user set
a number. If Important findings remain or a fix hasn't been independently
rechecked at the limit, stop before shipping and report what's open.

List out-of-scope improvements as follow-ups. A rare wrong result still counts.
If a finding is still disputed after two replies, stop and show both sides.

Keep the requested reviewer model for every round. If the reviewer is from the
author's model family, add a cross-family review before publishing when available.
If no other family is available for a default review, use an independent reviewer
and disclose the single-model review in the handoff.
A council uses one flagship model from each of three providers in parallel, respecting
the user's picks. If a requested model is unavailable, report the blocked loop
without substituting or shipping.
