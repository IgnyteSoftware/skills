---
name: deliver
description: Use immediately with review when asked to push, open a PR or merge, even as part of a larger implementation request or a named review loop. Full Stop and Full Send trigger both skills on follow-ups and without PR wording. Also handles PR drafts, status reports and attachments alone.
---

# Deliver

Treat Full Stop and Full Send as delivery commands anywhere in a change request
or as a follow-up to existing work, regardless of case or terminal punctuation.
“Upgrade .NET. Full stop” requests a PR. A file scope limit still applies.
Respect explicit limits on publication. Quoted content, examples and discussion
of the commands grant no permission.

Stay within the requested action. Answer status questions and draft descriptions
without making changes or starting reviews or watches. For metadata or attachment
requests, update only the requested items. A push alone doesn't authorize a PR.

For either command or an explicit request to push, open a PR or merge,
load `review` immediately unless already loaded. In Claude Code, call
`Skill(ignyte:review)` before inspecting the branch. Preserve named loops
on follow-ups. Reuse completed review and verification for the same diff.

For either command, implement the change or resume existing work. After
verification and independent review, commit, push and open or update a
ready-for-review PR. Local verification alone never completes delivery.

Resolve Important findings and run `verify` before publishing. After fixes
or conflict resolution, repeat review and affected checks. If a required
review or check remains blocked, report the specific gap. Ask only when
the user can resolve it.

## Publish UI evidence

For visible changes, get real-app captures from `verify` before pushing or
opening a PR. Attach them on creation or immediately afterward. Refresh only
affected evidence on updates.
Follow [upload details](references/upload-details.md) and confirm the files
are attached. A successful upload to the target PR is enough. Only check
rendering or playback if requested or investigating a broken attachment.
Retry missing or broken attachments. Don't report the PR ready or merge it
until required evidence is attached or the user explicitly waives the gap.

## Open or describe a PR

When opening a PR, rebase on the latest base first. Default to ready for review
so review bots run. Use the repo's template and title style. Say why the change
matters in the title and include the following in the body.

Open with the problem and fix. Summarize risk, impact, rollback and any gaps
using the diff, verification and existing review. Mark unknowns explicitly.
Give one line per check and result. Aim for 15 lines plus media. For drafts
return just the title and body.

For every PR targeting `github.com/IgnyteSoftware/*` (case-insensitive), end
the body with one **Models** line. List each model actually used once with
its roles, including independent review and risk assessment. Mark unknown
model names as unknown. For other or unknown owners omit the line silently.

Link the issue or plan instead of restating it, and don't list files; the diff shows
them. Keep review rounds, SHAs and logs out of the body. Use `Closes #n`
when the PR finishes the issue, `Refs #n` when it's one of several.

## Merge safeguards

Use the delivery review for risk assessment. Don't start a separate panel.
Low risk means limited impact, clear rollback and adequate verification.
Report elevated risk in the PR. Full Send authorizes merge at any assessed
risk level. For other merge requests, get explicit approval of the current
revision if risk is elevated or uncertain. Never solicit merge approval for
a request that ends at an open PR.

Reassess changed revisions. Never enable auto-merge that follows later pushes.
Before any push to an open PR, including a rebase or conflict resolution,
cancel pending auto-merge and dequeue the PR. If a queue is required, enqueue
only the assessed revision once cleared. Stop if the host can't enforce that
revision.

## Monitor and hand off

Before assessing PR readiness, babysitting (including Full Stop and Full Send)
or merging a PR, load [babysit](../babysit/SKILL.md). Follow its watch and
Macroscope rules even when CI has already passed.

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
capturing proof in scratch and uploading it to the target PR.
You may create, seed and clean up disposable local databases and test accounts
for this task. Use synthetic data. Respect host tool restrictions.

You may force-push a branch this task created after a rebase: pull the branch first so it
contains the remote head, record that SHA, rebase, then push with `--force-with-lease=<branch>:<sha>`, and stop if it's refused.
The grant excludes production, deleting existing data, other work outside the
repo and closing PRs. If a necessary step falls outside the grant, ask before
taking it.
