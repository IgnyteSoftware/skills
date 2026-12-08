---
name: handbook
description: Use when looking up Ignyte business procedures or facts in the Hub handbook, or proposing a handbook change.
---

# Handbook

Search the handbook through the Hub's MCP tools before you guess or ask:
`knowledge_search(query, handbook?)`, `knowledge_list(handbook)` and
`knowledge_read(handbook, path)`. The handbooks are `handbook`, for all staff, and
`handbook-admin`. A page marked as needing review may be out of date, so check its
facts against the real system where you can.

When the handbook lacks something or has it wrong, offer to propose a change. If the
user agrees, call `knowledge_propose(handbook, path, text, summary)` with the whole
Markdown page at a path under `pages/`, with its header: `title`, `owner`, `reviewed`
and `applies-to`. Set `reviewed` to today only when you've checked the whole page. The
proposal is a pull request a person merges; give the user its link. Never put a secret
in a page; write where it's kept.
