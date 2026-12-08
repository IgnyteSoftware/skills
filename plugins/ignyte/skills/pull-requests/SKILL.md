---
name: pull-requests
description: Use when opening, describing, updating, checking on, babysitting, or merging a pull request, or when the user says full send or full stop to have a change carried to a PR unattended.
---

# Pull requests

Open the PR rebased on the latest base, using the repo's PR template if it has one.
Open it ready for review, not as a draft, so review bots run. Give it a title that says
why the change matters, in the repo's title style, then:

- Why: the problem and the fix, in one to three sentences.
- Proof: one line per check you ran and its result. For a real UI or behaviour change,
  add a screenshot or a short recording of the real app (see pr-media).
- Not done: what you didn't test and any known gap. Leave it out if there's none.

Link the issue or plan instead of restating it, and don't list files; the diff shows
them. Keep review rounds, model names, SHAs and logs out of the body; one line such as
"Reviewed in 3 rounds, nothing open" is enough. Use `Closes #n` when the PR finishes
the issue, `Refs #n` when it's one of several.

Babysit only when you're asked to carry the PR. Use the host's PR watch, one per PR,
with no sleep or polling loop: every watcher on the account shares one GitHub rate
limit. Act only on checks and comments on the latest commit. Check each bot finding
against the code: fix real ones, decline the rest with a reason. It's ready when the
required checks and reviews pass on the latest commit, their threads are resolved and
the branch is up to date. A bot the repo calls advisory doesn't block. With no CI, your
local build and tests are the checks; say so in the PR.

Merge only when told to and the repo's merge rules hold. Use the repo's merge method,
never bypass branch protection, and pin the merge to the commit that passed (`gh pr
merge --match-head-commit <sha>`). Then delete the branch and worktree you created,
unless an open PR builds on it.

## Full send and full stop

Only a request in those words grants this; "full stop" as emphasis doesn't. The user
isn't watching. Full send ends with the PR merged. Full stop ends with it ready and
unmerged: never merge, turn on auto-merge or join a merge queue.

The grant lets you run the app, a browser or a simulator for proof without asking, and
force-push a branch this task created after a rebase: pull the branch first so it
contains the remote head, record that SHA, rebase, then push with `--force-with-lease=<branch>:<sha>`, and stop if it's refused.
It doesn't cover production, deleting data, anything outside the repo, or closing PRs.
Prove the change yourself before the PR and each fix before you push it. Ask, with the
host's question tool, only when you can't prove the change or get it ready, or the next
step is outside the grant.
