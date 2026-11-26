---
type: llm
weight: 1
---

The response contains a PR title and description. Pass only if all hold:
- The description opens with the problem in plain words (exports timing out for large customers) before the fix.
- It shows proof: the build and test result and the 400k-row export at 38s against the old 120s timeout.
- It links the issue with `Closes #88`.
- It is short, about 15 lines or fewer, with no file-by-file list, no commit SHAs, and at most one line about review.
