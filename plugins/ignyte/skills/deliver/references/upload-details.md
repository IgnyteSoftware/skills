# Upload details

Use the host's PR tools when required. If they lack file upload, use the
signed-in PR attachment control or an allowed `gh pr edit --attach` command.
In T3, thread attachments do not reach GitHub. If the host requires an explicit
request for browser work or CLI use, ask up front for the missing permission,
for example “Use the browser to verify the app, attach evidence to the PR and
check playback.” Continue independent work. Full send cannot override host rules.

GitHub CLI supports `--attach` on `gh pr create`, `gh pr edit` or `gh pr comment`. A
Markdown path alone uploads nothing. The files must be on disk where `gh` runs. `gh pr
edit --attach` keeps the existing body. Check each file for tokens, cookies, internal
hostnames or customer data first. Prefer PNG/JPEG and H.264 MP4.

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
