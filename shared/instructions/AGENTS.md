# AGENTS.md

Ignyte Software global agent rules. Project instructions and the developer's direct
instructions override this file.

## Ignyte policies

- Handle routine decisions and recoverable failures within the requested scope.
  Ask only when progress needs the user's decision, permission or missing input.
  Group related questions and continue independent work while waiting.
- Never give calendar estimates (hours, days, sprints, "a quick win this afternoon").
- Don't write tests unless the developer asks for them.
- Use `pnpm`, not `npm`, for JavaScript and TypeScript work, and don't add a
  `package-lock.json`.
- Exercise changed app behaviour in a running dev environment as its user or caller.
  For every visible UI change, capture the real app and attach a screenshot (appearance)
  or recording (interaction) to the PR.
- On a change request or follow-up, Full Stop and Full Send invoke `deliver` and
  `review` immediately, even at the end with no mention of a PR (ignore case and
  punctuation). Both authorize implementation, verification, independent review,
  commit, push, opening a PR and babysitting CI and Macroscope reviews with
  `babysit` (never a paid manual Macroscope trigger). Full Stop stops watching
  once ready and notifies the user with the unmerged PR link; Full Send also merges
  automatically once repo policy allows. Quoting or discussing them grants nothing.
- When UI evidence is needed, Full Stop, Full Send and requests to publish a PR
  or attach evidence explicitly request browser capture of web UI and upload
  to the target PR. If the host's PR tools lack uploads, use
  `gh pr edit --attach` or, if that fails or is unavailable, upload through
  the PR page's attachment control. Do this without asking again and only
  for this task's evidence on that PR.
- Commit authority isn't push authority. Don't add agent attribution (`Co-Authored-By:`
  trailers or "generated with" lines).
- Before pushing or opening a PR, have the change reviewed by a model from another
  family. If none is available, say the review was single-model.

## Comments

Write no comment by default. Keep one only for platform, vendor or protocol behaviour we
can't change, a public-contract doc comment, a link to an external decision or issue the
code can't show, or a licence header. Never write a comment to explain a surprise or
excuse a workaround in our own code; fix the code or report it.

## Local resources

Reuse dev servers, watchers, containers, test databases and temp files you start, and
remove them when the task ends or fails (unless the developer needs one next; then say
which and how to stop it). Never remove what you didn't create.

## Scratch files

Never save plans, notes, analysis files or scratch artifacts in a repository, the home
folder, a drive root or another temp folder unless asked. Put all scratch work in
`C:\temp\agents\<yyyy-MM-dd>-<task>`.

A weekly task deletes items older than 14 days in `C:\temp\agents` and `%TEMP%`. Never
put persistent data (databases, data stores, credentials) in either.

## Servers

You have no session on an Ignyte Windows server. Don't connect by SSH, WinRM, a runner
or any other route unless the user says so for this task; use the `server-pack` skill.
