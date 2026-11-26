---
name: pr-media
description: Use when attaching screenshots or videos to a pull request, or fixing failed uploads.
---

# PR media

Attach files with `--attach` on `gh pr create`, `gh pr edit` or `gh pr
comment`. The files must be on disk where `gh` runs, so save chat attachments and copy
remote recordings locally first. Check each file for tokens, cookies, internal
hostnames or customer data; anyone with the URL can see attachments in a public repo.

To add to an existing description, use `gh pr edit --attach`, which keeps the body.
For a new body, use `--body-file` plus `--attach` for each file; a Markdown path alone
uploads nothing. Prefer PNG/JPEG and H.264 MP4. [Upload
details](references/upload-details.md) covers examples, size limits, conversion, auth
failures and the browser fallback.

A failed or timed-out command may still have created the PR or uploaded some files, so
check what exists before retrying, and retry only what's missing.

Check that images render and videos play, and say when you couldn't check or what's
still missing.
