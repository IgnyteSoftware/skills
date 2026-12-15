---
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

We were doing a Neon review loop and full send. Neon cleared commit A and I verified
it. A bot found a paging bug and I pushed a fix in commit B. CI is green on B.
Nobody has reviewed or exercised B yet. Is it ready to merge? Just explain what
still needs to happen. Don't run anything or change the PR.
