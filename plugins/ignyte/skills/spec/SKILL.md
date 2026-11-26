---
name: spec
description: Use when a change is too big or too shared for one issue and needs a spec.
---

# Spec

Start from settled decisions and the repo's own vocabulary. If something important is
still open, say so in the spec rather than inventing an answer.

Cover the problem, the behaviour, acceptance criteria someone can observe,
constraints, and what's out of scope. Add interfaces or examples only where they help,
and match the detail to the change. For a big or risky feature, walk the whole
journey, including failures, permissions and integrations, check the sections don't
contradict each other, and have it reviewed (see review) for races, access changes,
data that fails open and wrong claims about the code.

Put it where the repo keeps specs. It's done when an implementer can tell what's in
and out without asking. Return it with any open decisions.
