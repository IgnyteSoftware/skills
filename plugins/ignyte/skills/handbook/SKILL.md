---
name: handbook
description: Use when work needs Ignyte-specific business facts or procedures, when the user asks about the handbook, or when you find handbook content that is missing or wrong.
---

# Handbook

Ignyte's handbook holds its procedures and business facts. Consult it through the
Hub's MCP tools before you guess or ask.

Use `knowledge_search(query, handbook?)` to find pages, `knowledge_list(handbook)` to
list them, and `knowledge_read(handbook, path)` to read one. The handbooks are
`handbook`, for all staff, and `handbook-admin`, for admins. You see what the user may
see, so a page you cannot get may be missing or closed to them.

A page marked as needing review may be out of date. Check its facts against the real
system where you can, and tell the user what you could not confirm.

When you find something the handbook lacks or has wrong, tell the user and offer to
propose it. If they agree, call `knowledge_propose(handbook, path, text, summary)`.
Send the whole Markdown page, at a path under `pages/`, with its header: `title`,
`owner`, `reviewed` and `applies-to`. Set `reviewed` to today only when you have
checked the whole page. Keep one subject to a page and write steps as a numbered
list. A proposal is a pull request that a person merges, so give the user its link.

Never put a secret in a page. Write where the credential is kept instead.

If the tools are unavailable, tell the user and carry on without the handbook where
you can.
