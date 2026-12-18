# Upload details

Use the host's PR tools to create or update the PR. In T3, thread attachments
stay in the conversation. If the PR tools lack uploads, follow the user's
standing browser and CLI instructions for PR evidence. Check the upload and
playback routes up front. Only if the host requires a separate grant and no
permitted route works, ask once for the blocked step and continue independent work.

1. Finish body edits first. Confirm the target repository and PR number from
   the PR tool. Check existing attachments before adding more.
2. Check each capture for tokens, cookies, internal hostnames or customer data.
   If the host supports uploads, attach the clean files there. Otherwise run
   `gh pr edit` with the explicit repo, PR number and one `--attach` per missing
   file. Omit body flags to preserve the description. If the CLI is unavailable
   or fails, check what uploaded and use the signed-in PR attachment control
   for missing files. Fetch the latest body before later edits to keep media links.
3. Open the target PR in the browser and verify every image renders and each
   recording plays. Report any unresolved blocker.

GitHub CLI supports `--attach` on `gh pr create`, `gh pr edit` or `gh pr comment`. A
Markdown path alone uploads nothing. The files must be on disk where `gh` runs. `gh pr
edit --attach` keeps the existing body. Prefer PNG/JPEG and H.264 MP4.

A failed or timed-out command may still have created the PR or uploaded some files, so
check what exists and retry only what's missing. Check that images render and videos
play.

```powershell
gh pr edit 123 --repo OWNER/REPO --attach './evidence/after.png#Updated checkout screen' --attach './evidence/demo.mp4'
gh pr comment 123 --repo OWNER/REPO --body-file evidence.md --attach ./evidence/demo.mp4
```

- Image alt text follows `#` in a quoted argument; videos don't take it. Everything
  after the first `#` is alt text, so rename a file whose path contains one.
- Use absolute paths when the working directory is uncertain. Up to 50 attachments per
  command.
- One unsupported extension fails the whole command before any upload. Supported: png,
  jpg, jpeg, gif, webp, svg, mp4, mov, webm.
- Use `--edit-last` on a comment only after checking the last comment is the right one.

## Upload failures

Check `gh pr edit --help` for `--attach` and `gh auth status` for the account. Uploads
need OAuth or a PAT with write access (`gh repo view OWNER/REPO --json
viewerPermission`); app installation tokens and GitHub Enterprise Server don't work as
of GitHub CLI 2.101.0. If native upload fails, use the signed-in browser's attachment
control on the PR. Never move private evidence to public hosting or commit media to
the repo to get a URL.

## Size and conversion

GitHub allows 10 MB for images and videos on free plans, up to 100 MB for videos on
paid plans. Target under 10 MB when unsure. Convert to a new file:

```powershell
ffmpeg -n -i ./evidence/demo.webm -c:v libx264 -crf 28 -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:a aac -movflags +faststart ./evidence/demo.mp4
```

`-n` refuses to overwrite an existing output but still exits 0, so give every
re-encode a new filename and measure the new file. If it's too large, shorten it or
lower the resolution while keeping text readable.
