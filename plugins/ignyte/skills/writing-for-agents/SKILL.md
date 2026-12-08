---
name: writing-for-agents
description: Use when writing or editing skills, AGENTS.md, CLAUDE.md, or other agent instructions.
---

# Writing for agents

Assume the model is capable. Write only what changes a decision or prevents a failure
you've seen, and give the reason when a rule looks arbitrary. Leave out general method,
capitals for emphasis, "if in doubt" rules, fixed rituals and counts with no reason;
they make models over-apply and follow the rest less. A new skill must name the failure
it prevents and earn its place in usage; otherwise put the rule in AGENTS.md or leave
it out.

Write the description as one short trigger sentence that starts "Use when". Keep a
colon followed by a space out of it; that breaks the frontmatter and the skill silently
stops loading. Put long reference material behind a link. Give each rule one home:
always-on rules in AGENTS.md, procedures in skills, anything that must never be skipped
in hooks or branch protection.

Give every skill an `agents/openai.yaml` like the others; Codex reads its display name
and short description.

Test with `claude plugin eval plugins/ignyte`. Add or update a case in
`plugins/ignyte/evals/` when you change a description or behaviour. It covers Claude
only, so check Codex and Gemini by hand.
