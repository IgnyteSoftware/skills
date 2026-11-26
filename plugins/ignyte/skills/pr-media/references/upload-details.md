# Upload details

## Commands

Append to a PR description without replacing its body:

```powershell
gh pr edit 123 --repo OWNER/REPO --attach './evidence/after.png#Updated checkout screen' --attach './evidence/demo.mp4'
```

For a new PR, add `--body-file pr-body.md` and repeated `--attach` flags to the
normal creation command. For a comment:

```powershell
gh pr comment 123 --repo OWNER/REPO --body-file evidence.md --attach ./evidence/demo.mp4
```

Image alt text follows `#` in a quoted argument; videos do not accept it. Everything
after the first `#` is alt text, so rename a file whose path contains one. The CLI
rewrites local Markdown references for attached files and appends files the body
does not reference. Use absolute attachment paths when the working directory is
uncertain. Each command accepts up to 50 attachments. An unsupported extension fails
before any upload, so nothing on that command reaches the PR (supported: png, jpg,
jpeg, gif, webp, svg, mp4, mov, webm).

When recovering a comment, use `--edit-last` only after checking that the last comment
is the intended one. Preserve its existing body. Let the CLI generate video markup;
when writing it manually, put the hosted video URL in its own paragraph.

## Upload failures

Check `gh pr edit --help` for `--attach` and `gh auth status` for the active account.
If the flag is missing, update GitHub CLI through the developer's package manager
within the task's installation authority. Check repository access with:

```powershell
gh repo view OWNER/REPO --json viewerPermission
```

In GitHub CLI 2.101.0, uploads require OAuth, a classic PAT, or a fine-grained PAT,
plus WRITE, MAINTAIN, or ADMIN access. App installation tokens and GitHub Enterprise
Server are unsupported in that version. Recheck current support if a newer version
behaves differently.

If native upload is unsupported, use the signed-in browser's attachment control on
the PR. Do not move private evidence to public hosting or commit media to the repo
just to obtain a URL.

## Recordings and size limits

Finish and transfer recordings before uploading. T3's `preview_recording_stop`, when
available, returns a local path after transfer. Its transfer limit does not establish
that GitHub will accept the file.

GitHub allows 10 MB for images/GIFs and videos on free plans. Paid plans allow videos
up to 100 MB, subject to uploader eligibility. Target below 10 MB when eligibility
is unknown. Leave a size margin. H.264 MP4 provides broad browser compatibility.

Use FFmpeg and ffprobe when conversion or compression is needed. On Windows,
`Gyan.FFmpeg` supplies both through winget; install within the task's authority.
Write to a new file so the original remains available:

```powershell
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt -show_entries format=duration,size -of json ./evidence/demo.webm
ffmpeg -n -i ./evidence/demo.webm -c:v libx264 -crf 28 -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:a aac -movflags +faststart ./evidence/demo.mp4
ffmpeg -v error -i ./evidence/demo.mp4 -f null -
```

`-n` refuses to overwrite an existing output but still exits 0 (FFmpeg 9.0.2), so
give every re-encode a new filename; measuring the old file reports the old size.
Check the exit codes, playback, and output size. CRF controls quality, not a size
ceiling. If the result is too large, shorten the recording or lower resolution or
quality while keeping the relevant text readable, then measure again.

Sources: [CLI attachments](https://docs.github.com/en/github-cli/github-cli/attaching-files-with-github-cli),
[partial-success behavior](https://cli.github.com/manual/gh_pr_edit),
[2.101.0 credential checks](https://github.com/cli/cli/blob/v2.101.0/internal/attachments/client.go),
[GitHub limits and codecs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files).
