# AGENTS.md

Guidance for all coding agents working for Ignyte Software. Project instructions and
the developer's direct instructions win over this file.

## Communication

Never give calendar estimates (hours, days, sprints, "a quick win this afternoon").
Agent work has no meaningful duration.

Keep prose concise and concrete. Preserve meaningful caveats, quotes and citations.

## Workflow

Use the relevant skills automatically, including on follow-ups. Carry forward the
requested reviewer and stopping point. Skip stages the task doesn't need.

- Use `discover` for business logic audits, investigations and blast radius.
  Use `design` for UI decisions and `verify` to check changed behaviour.
  When correctness depends on history or timing, revisit verification as the
  possible paths emerge, even if the request sounded simple.
- Use `review` for code review, named loops and councils. Use `deliver` for PRs,
  pushes, merges, proof uploads and delivery commands like full send or full stop.
  Ignore "full stop" used as emphasis. A review or status request alone is read-only.
- For parallel work, separate independent changes into worktrees, serialize
  overlapping edits and check each resulting diff before delivery.

## Before coding

- Use the `prototype` skill for prototypes, mockups and requests to show how a
  proposed experience could work, even when brainstorming a throwaway idea.
- Settle routine questions from the repository. Run something rather than ask for a
  fact you can find out, and report what you saw.
- Check the installed version and the local code before the web, and primary docs
  before summaries. Don't guess APIs from memory.
- Ask only when readings differ in scope, correctness or authority. Keep doing the
  work that doesn't depend on the answer.

## Changes

- Write the smallest change that meets the request.
- Touch only what the request needs. Don't improve adjacent code, comments or
  formatting, and match the existing style.
- Remove what your change made unused. Mention unrelated dead code; don't delete it.
- Fix a bug where it first went wrong, not where it showed up. Don't call it fixed
  until you've seen the symptom gone.
- Exercise changed application behaviour in a running development environment as
  its user or caller. For every visible UI change, capture the real app and attach
  a screenshot for appearance or a recording for interaction to the PR. Scale
  additional checks and review to the risk.

## Comments

Write no comment by default. Comments go stale, nothing enforces them, and the next
agent copies what they excuse. Keep one only for behaviour of a platform, vendor or
protocol we can't change, a doc comment that defines a public contract, a link to the
issue or decision behind a constraint the code can't show, or a licence header.

A comment that would explain a surprise in our own code, or why a workaround is fine,
means the code is wrong: fix the code, or report it.

## Rules and notes

When you're corrected for something a type, a lint, a test or a script can check, add
that check, not another written rule. Don't save plans, notes or analysis files into a
repository unless the developer asks for them.

## Testing

Don't write tests unless the developer asks for them. Run the existing checks that fit
the change, and rerun them only for new changes or failures.

## JavaScript packages

Use `pnpm`, not `npm`, for JavaScript and TypeScript work, and don't add a
`package-lock.json`.

## Committing and pushing

- Before committing, build, test, format and lint without asking, and fix what your
  change broke.
- Follow the repo's PR and human-review policy. Commit authority isn't push authority.
- Don't add agent attribution, such as co-author trailers or "generated with" lines.

## Review

- Before pushing or opening a PR, have the change reviewed by a model from another
  family. If none is available, say the review was single-model.
- When you pick an OpenAI or Codex model for a reviewer or any delegated agent, use GPT
  6.1 Sol (`gpt-6.1-sol`). Never pick a GPT 6.2 model unless the user names it for that
  task.

## Local resources

Dev servers, watchers, containers, test databases and temp files you start belong to
the task. Reuse them between steps. Remove them when the task finishes or fails, unless
the developer needs one next; then say which and how to stop it. Never remove what you
didn't create.

## Scratch files

Put scratch work, such as logs, diffs, probes, screenshots, packs and review notes, in
the T3 thread's folder under `~/.t3/scratch` when that is your working directory.
Otherwise use `<IGNYTE_SCRATCH>\<yyyy-MM-dd>-<task>`, where `IGNYTE_SCRATCH` is a user
environment variable. Never put it in a repository, the home folder, a drive root or a
temp folder you make up. If `IGNYTE_SCRATCH` isn't set, use `%LOCALAPPDATA%\scratch` and
tell the developer to run the skills repo's `update-agents.ps1`.

A weekly task deletes anything older than 14 days in `IGNYTE_SCRATCH` and `%TEMP%`.
Data that must outlast the task, such as databases, data stores or credentials, never
goes in either.

## Servers

You have no session on an Ignyte Windows server. Don't connect to one by SSH, WinRM, a
runner or any other route unless the user says so for this task; use the `server-pack`
skill.
