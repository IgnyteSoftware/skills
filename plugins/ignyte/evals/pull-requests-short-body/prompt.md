---
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
---

Write the PR description for this change and show it to me; don't open the PR. The
change fixes the invoice export timing out for large customers by streaming rows
instead of loading them all into memory. I ran `dotnet build` and `dotnet test` (212
passed), and exported a 400k-row customer in 38s; it used to time out at 120s. A
reviewer bot and two review rounds with another model found nothing open. It's issue #88.
