---
name: deliver
description: Use immediately for Full Stop (implement, verify, review, open a PR, babysit to ready and notify) or Full Send (also merge automatically), even at the end of a request without PR wording. Also handles pushes, PRs, merges, PR descriptions, reports and proof uploads.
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

For either command, implement the change or resume existing work. After
verification and independent review, commit, push and open or update a
ready-for-review PR. Local verification alone never completes delivery.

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

Before assessing PR readiness, babysitting (including Full Stop and Full Send)
or merging a PR, load [babysit](../babysit/SKILL.md). Follow its watch and
Macroscope rules even when CI has already passed.

For human review, present the PR with proof and outstanding decisions. Leave it
unmerged.

Merge only when authorized, the PR is ready and the repo allows it. Use the
repo's merge method, respect branch protection, confirm the base still matches
the reviewed diff, and pin the head (`pull_request_merge` `expectedHeadSha` or
`gh pr merge --match-head-commit <sha>`). Then delete the branch and worktree
you created, unless an open PR builds on it.

## Full send and full stop

Both commands babysit the PR through CI, Macroscope and blocking threads
(neither authorizes a paid Macroscope trigger). The only difference is merging:

- **Full Stop** disables auto-merge and dequeues immediately, stops watching
  once checks, automated reviews and blocking threads clear, and notifies the
  user with the unmerged PR link and review outcome (noting any required human
  approval).
- **Full Send** merges automatically once ready under repo policy, then reports
  the PR link and result.
- If blocked, stop watching and report the blocker, what remains and the PR link.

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
