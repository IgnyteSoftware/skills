# AGENTS.md

Guidance for all coding agents working for Ignyte Software. Project instructions and
the developer's direct instructions win over this file.

## Communication

Never give calendar estimates (hours, days, sprints, "a quick win this afternoon").
Agent work has no meaningful duration.

## Before coding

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
- Size verification, review and proof to the risk. A small, low-risk change needs one
  quick check, not a multi-angle review or a recording.

## Comments

Comment only what is hard to follow or looks wrong on purpose, and say why. Use one or
two short sentences in plain words.

## Testing

Don't write tests unless the developer asks for them. Run the existing checks that fit
the change, and rerun them only for new changes or failures.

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

## Servers

You have no session on an Ignyte Windows server. Don't connect to one by SSH, WinRM, a
runner or any other route unless the user says so for this task; use the `server-pack`
skill.
