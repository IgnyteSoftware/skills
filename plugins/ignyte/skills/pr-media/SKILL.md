---
name: pr-media
description: Use when attaching screenshots or videos to a pull request, or fixing failed uploads.
---

# PR media

Attach files with `--attach` on `gh pr create`, `gh pr edit` or `gh pr comment`; a
Markdown path alone uploads nothing. The files must be on disk where `gh` runs. `gh pr
edit --attach` keeps the existing body. Check each file for tokens, cookies, internal
hostnames or customer data first. Prefer PNG/JPEG and H.264 MP4. [Upload
details](references/upload-details.md) covers alt text, limits, conversion and auth
failures.

A failed or timed-out command may still have created the PR or uploaded some files, so
check what exists and retry only what's missing. Check that images render and videos
play.
