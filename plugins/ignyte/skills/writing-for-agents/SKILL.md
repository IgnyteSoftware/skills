---
name: writing-for-agents
description: Use when writing or editing skills, AGENTS.md, CLAUDE.md, or other agent instructions.
---

# Writing for agents

Assume the model is capable. Write only what changes a decision or prevents a failure
you've seen, and give the reason when a rule looks arbitrary. Leave out general
method, capitals for emphasis, "if in doubt" rules, fixed rituals, counts with no
reason, and model names without eval evidence; they make models over-apply and follow
the rest less.

Write the description as one short trigger sentence that starts "Use when" and names
the actions and keywords that should load the skill. Keep a colon followed by a space out of it; that breaks the frontmatter
and the skill silently stops loading. Keep the body to a few short paragraphs that get oriented, do the work
and say what to return, and put long reference material behind a link. Give each rule
one home: facts and always-on rules in AGENTS.md, procedures in skills, anything that
must never be skipped in hooks or branch protection. Don't build a skill that picks
other skills; fix the descriptions instead.

Give every skill an `agents/openai.yaml` like the others; the tests check it.

Test with `claude plugin eval plugins/ignyte`. Every skill has a case in
`plugins/ignyte/evals/` that checks it loads; add or update one when you change a
description or behaviour, and run the suite before and after. It covers Claude only,
so check Codex and Gemini by hand. Report what you saw, not what the text intends.
