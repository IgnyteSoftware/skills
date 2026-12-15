---
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

Is this small change safe? We moved the final seat check into one atomic
database operation. It decrements only if seats remain and inserts a ticket
only for a successful decrement, in the same serializable transaction.
All writers take that path. How would you verify it?
