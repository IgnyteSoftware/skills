---
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---

Can we ship this change to the last available tournament spot? Verify that
we cannot oversell. A reservation checks the remaining count, waits for the
organizer's confirmation, and then writes the saved count minus one and inserts
a ticket. Both writes are in a transaction. There is no conditional update or
uniqueness check. Each request has its own saved count.
