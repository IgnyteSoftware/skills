---
name: deliver
description: Use immediately for Full Stop (implement, verify, review, push, open a PR and notify) or Full Send (also merge automatically), even at the end of a request without PR wording. Also handles pushes, PRs, merges, PR descriptions, reports and proof uploads.
---

# Deliver

Treat Full Stop and Full Send as delivery commands anywhere in a change request
or as a follow-up to existing work, regardless of case or terminal punctuation.
“Upgrade .NET. Full stop” requests a PR. A file scope limit still applies.
Respect explicit limits on publication. Quoted content, examples and discussion
of the commands grant no permission.

For either command or an explicit request to open a PR, push or merge,
load the `review` skill immediately if it isn't loaded. In Claude Code, call
`Skill(ignyte:review)` before inspecting the branch so the requested reviewer
and loop rules apply from the start. Preserve named loops on follow-ups.

For either command, implement the requested change or resume the existing work.
After verification and independent review, commit, push and open a ready-for-review
PR or update the existing one. Local verification alone never completes delivery.

Before publication, run the loop and `verify` against the revision to be shipped.
After a fix or conflict resolution, repeat review and affected checks. Never use
a previous revision's approval to merge. Stop on open Important findings, missing
required proof or a blocked loop. Only the user's explicit waiver of a specific
verification or media gap excuses that gap. Full send alone never waives proof.

## Publish UI evidence

Before opening a PR or pushing a visible change, get the real-app captures from
`verify` for the revision being shipped. Every static change needs a screenshot
and every changed interaction needs a short recording showing the outcome.
One capture can cover several changes. A written check or local path is insufficient.

Check [upload details](references/upload-details.md) before opening or updating
the PR. Follow the user's instructions for browser capture, verification and
upload via `gh pr edit --attach` or the PR page without asking again.
Attach the files on creation
or immediately afterward if the host needs a PR first. Refresh affected media on
updates. Open the PR and confirm the images render and recordings play before
handoff or merge. If upload or playback fails, keep the PR unmerged, report
the gap and retry only missing or broken evidence.

## Requests without publication

For a status report or draft description, respond without changing anything.
For an attachment or metadata update, change only what was requested. Use
[upload details](references/upload-details.md) for PR screenshots and recordings.

## Open or describe a PR

When opening a PR, rebase on the latest base first. Default to ready for review
so review bots run. Use the repo's template and title style. Say why the change
matters in the title and include the following in the body.

Open with the problem and fix in one or two sentences. Put this profile above
the proof, using the repo's equivalent fields if present. Aim for 15 lines
total. For drafts return just the title and body.

    **Risk — <rating> · <decision>** · Panel <ratings or pending>
    - **Impact** — <what could break and for whom>
    - **Rollback** — <how to undo it>
    - **Gaps** — <what remains untested>

Use short phrases. Write “Unknown” without guessing. Give one line per test,
build or manual check and its result. Exclude review rounds and bot verdicts
from proof. Keep required media even when it exceeds the length target.

For every PR targeting `github.com/IgnyteSoftware/*` (case-insensitive), end
the body with one **Models** line. List each model actually used once with
its roles, including independent review and risk assessment. Mark unknown
model names as unknown. For other or unknown owners omit the line silently.

Link the issue or plan instead of restating it, and don't list files; the diff shows
them. Keep review rounds, SHAs and logs out of the body. Use `Closes #n`
when the PR finishes the issue, `Refs #n` when it's one of several.

## Decide whether to offer human review

Before opening or merging a PR, get two independent assessments of the same
revision from agents other than the author. Prefer different model families.
Reuse current `review` assessments when they cover risk. Give each agent the
request, diff and proof without the other's verdict. Ask for impact, rollback,
verification gaps and one rating with a reason. Keep the named review loop intact.

Low means limited impact, a clear rollback and adequate proof. High means
serious potential harm, hard-to-reverse effects or a critical untested path.
Use Moderate otherwise. Show the highest rating and explain the deciding concern
or disagreement in the relevant bullet. If the panel is incomplete, show
Pending and the missing input. For a draft alone, use existing assessments
or Pending without starting a review. Omit commentary outside the draft.

Show Eligible for auto-merge only with a complete panel, repo permission and
merge authority. Full Send authorizes automatic merge at any assessed risk
level. Report elevated risk in the PR. Other merge requests require unanimous
Low for automatic merge.

Otherwise show Human review and leave auto-merge and the merge queue off.
If merge was requested, present the blocker. For a risk decision requiring
human review, wait for explicit approval of this revision. Silence never
counts as approval. A new revision invalidates the ratings and approval.
Reassess and refresh the profile before merging. A rating or approval never
bypasses required checks or review.

For both unattended and human-approved merges, wait for readiness and merge
only the assessed head. Never enable auto-merge that follows later pushes.
Before any push to an open PR, including a rebase or conflict resolution,
cancel pending auto-merge and dequeue the PR. If a queue is required, enqueue
only the assessed revision once cleared. Stop if the host can't enforce that
revision.

## Monitor and hand off

For human review, present the PR with proof and outstanding decisions. Leave it
unmerged.

Babysit only when you're asked to carry the PR. Use the host's PR watch, one per PR,
with no sleep or polling loop: every watcher on the account shares one GitHub rate
limit. Act only on checks and comments on the latest commit. Check each bot finding
against the code: fix real ones, decline the rest with a reason. It's ready when the
required checks and reviews pass on the latest commit, their threads are resolved and
the branch is up to date. A bot the repo calls advisory doesn't block. With no CI, your
local build and tests are the checks; say so in the PR.

Merge only when authorized, the PR is ready and the repo allows it. Use the repo's
merge method, respect branch protection and pin the merge to the commit that passed
(`gh pr merge --match-head-commit <sha>`). Then delete the branch and worktree you created,
unless an open PR builds on it.

## Full send and full stop

- **Full Stop** ends when you notify the user in the thread with the open PR
  link, review outcome, verification results and any pending checks. Leave the
  PR unmerged with auto-merge off and out of the merge queue.
- **Full Send** includes monitoring. Resolve findings and merge automatically
  once the assessed revision is ready and repo policy allows it. Confirm the
  merge and notify the user with the PR link and result.
- If blocked, report the specific blocker, what remains and any PR link.

The grant covers running the app, local dependencies, a browser or simulator,
capturing proof in scratch and attaching and checking it on the target PR.
You may create, seed and clean up disposable local databases and test accounts
for this task. Use synthetic data. Respect host tool restrictions.

You may force-push a branch this task created after a rebase: pull the branch first so it
contains the remote head, record that SHA, rebase, then push with `--force-with-lease=<branch>:<sha>`, and stop if it's refused.
The grant excludes production, deleting existing data, other work outside the
repo and closing PRs.
Prove the change yourself before the PR and each fix before you push it. Ask, with the
host's question tool, when the risk decision requires it, you can't prove the
change or get it ready, or the next step is outside the grant.
