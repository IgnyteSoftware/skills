---
name: pull-requests
description: Use when opening, describing, updating, checking on, babysitting, or merging a pull request.
---

# Pull requests

Open the PR once it has been reviewed (see review), its checks pass locally and it is
rebased on the latest base. Use the repo's PR template if it has one. Open it ready for
review, not as a draft, so review bots run.

Write it for a reviewer who has the diff and a minute to read the description. Give it
a title that says why the change matters, in the repo's title style. Then cover these,
under the template's headings if the repo has one:

- Why: the problem in plain words and the fix, in one to three sentences.
- Proof: one line per check you ran and its result, and for anything a user can see
  or do, the real app doing it, a screenshot for a static change or a short recording
  for behaviour (see pr-media). Passing mocked tests don't prove the experience works.
- Not done: what you didn't test and any known gap or follow-up. Leave it out if
  there's none.

Link the issue, spec or plan instead of restating it, and don't list every file, rule
or setting; the diff shows them. Keep review rounds, model names, SHAs and logs out of
the body; one line such as "Reviewed in 3 rounds, nothing open" is enough. Use
`Closes #n` when the PR finishes the issue, `Refs #n` when it's one of several.

Babysit only when you're asked to carry the PR. Wait with the host's PR watch when it
has one, one watcher per PR and no sleep or polling loop, since every watcher on the
account shares one GitHub rate limit. Stop the watch when you hand back. Act only on
checks and comments on the latest commit. Check each bot finding against the code before
changing anything: fix real findings, decline the rest with a reason, and list scope
growth as a follow-up instead of adding it. It's ready when the checks and reviews the
repo requires have passed on the latest commit, their threads are resolved and the
branch is up to date with its base. A bot the repo calls advisory doesn't block, nor do
its open threads unless the repo requires every conversation resolved; report what it
said, or that it didn't run. With no CI, your local build and tests are the checks; say
so in the PR. If you were only asked how it's doing, look once and report.

Merge only when you were told to, the PR is ready, and the repo's own merge rules hold,
such as a person reading drafted changelog entries. Use the repo's merge method, no
bypass of branch protection, and pin the merge to the commit that passed (`gh pr merge
--match-head-commit <sha>`). If the user asked to see it first, or a finding needs their
decision, leave it open and say why. After a merge, delete the branch and worktree you
created for it, unless an open PR builds on that branch. Report the URL and where it
stands.