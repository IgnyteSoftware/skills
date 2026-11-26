---
name: full-send
description: Use when the user says full send, to carry a change to a merged PR unattended, or full stop, to carry it to ready to merge, but not when full stop is only emphasis.
---

# Full send

The user isn't watching and wants the work finished without them. Full send ends with
the PR merged. Full stop ends with it ready and unmerged: never merge, turn on
auto-merge or join a merge queue. Only a request in those words grants this.

The request lets you merge once pull-requests' merge rule allows it (full send only), and
run the app, a browser, a simulator or whatever else proof needs without asking first.
It also lets you force-push a branch this task created after a rebase. Pull the branch
first so it contains the remote head, record that SHA, rebase, then push with
`--force-with-lease=<branch>:<sha>`; if the push is refused, stop and look. It doesn't
cover production, deleting data, anything outside the repo, closing PRs or other
branches.

1. Make the smallest change that meets the goal, on a branch.
2. Prove it yourself: reproduce the problem and watch the same steps pass, run the
   checks CI runs, and run the real app for anything a user sees.
3. Run the review loop (see review).
4. Open the PR (see pull-requests) with one line on how you proved it.
5. Babysit it to ready, proving each fix before you push it. Wait with the host's PR
   watch, which wakes you when the PR changes. Without one, ending your turn stops the
   work, so say where it stands when you stop.
6. Full send: merge (see pull-requests). Full stop: stop the watch and hand back.

Decide what you can with sensible defaults. Ask only when you can't prove the change,
can't get the PR ready yourself, the next step is outside the grant, or the goal is
unclear in a way that changes the result. Ask with the host's question tool, so the
thread shows it is waiting, and put the PR link, the blocker and your recommended
option first. If no answer comes, leave the PR unmerged and start the report with the
question.

Report the PR link, the merge commit or that it's ready, the proof, the review outcome
and each decision you made for the user.