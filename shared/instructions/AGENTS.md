# AGENTS.md

Guidance for all coding agents working for Ignyte Software.

## Agent communication — no calendar estimates

**Never give temporal estimates** (hours, days, weeks, sprints, quarters, “multi-quarter,”
“quick win this afternoon,” etc.). Calendar duration is meaningless for agent work: parallelism,
model choice, and available context/tokens are unknown to the estimator and change per session.

## Behavioural Guidelines

### 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:

- Resolve routine uncertainty from the repository and accepted decisions. State material assumptions.
- Ask when different interpretations would materially change scope, correctness, or authority.
- Don't ask for a fact you can find out by running something. Run it and report what you saw.
- Continue authorized work that does not depend on the answer. Pause only the blocked part.
- If a simpler approach meets the request, explain the tradeoff. Preserve the user's chosen outcome.

### 2. Simplicity

Build the smallest thing that meets the request. The `review` skill has a simplicity
finder that shows a smaller version when one exists; that check is where
over-engineering is caught, so it does not have to shape every decision up front.

### 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:

- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

## Development Standards

### Committing

- Before committing, build, run, test, format and lint. Do this without asking, fix
  failures your change caused, and rerun.

### PRs

- Follow the repository's delivery and human-review policy. Use a PR where that
  policy requires one; otherwise hand off the requested local changes or commit.
  Commit authority does not include push authority. Push only when authorized.
- Shared Ignyte skills are installed across Claude Code, Codex CLI, and Gemini. Use one when it fits the work; none
  is required, and none is an entry point for the others.

### Review
- Before pushing code or opening a PR, have the change reviewed by a model from another
  family, sized to the change. If no other model is available, say the review was
  single-model.

### Attribution

Don't add agent attribution, such as co-author trailers, "generated with" lines or
model credits, to commits or PRs. The configured git user authors the work and answers
for it, unless the user says otherwise.

### Testing

**Do not write tests unless the developer asks for them.**

Run the existing checks that fit the change. Once they pass, rerun or widen them only
for new changes, failures or open concerns. Verifying a change doesn't authorize
adding permanent test files.

A test written while the design is still moving locks in what the code does today, not
what it should do, and churns with every later change. Tests earn their place when a
developer picks the scenario: settled behaviour on a stable API, a bug that reached
production, or a path that is complex or has broken before. When asked for tests,
write them.

### Local resources

Local resources you start or create belong to the session: background processes such
as dev servers and watchers, containers, test databases, and temp files and folders.
Keep them running between steps and replies, and reuse them. Do not tear one down and
create it again for each change. Recreating them is slow and loses state the next step
may need; leaving them behind holds ports, memory, and disk after you have gone.

Clean them up when the developer's task is finished, not at the end of each reply, and
also when the task failed. Keep one only when the developer needs it next, and then say
which one and how to stop it. Never remove a resource you did not create.

### Comments

When you add or change code, comment only the parts that are hard to follow or
look wrong on purpose, and say why the code is that way. Do not restate what the
code does. Write one or two short sentences using ASD-STE100 principles: active
voice, plain words, one idea per sentence. Comments on clear code go stale and
mislead humans and agents alike.

---

**This is general guidance, always adhere to project specific instructions or instructions from the developer directly if they contradict anything in this file.**
