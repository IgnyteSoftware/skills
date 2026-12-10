---
name: server-pack
description: Use when something must run on an Ignyte Windows server such as IGNYTESERVER2, or when you could reach one by SSH, WinRM or a runner.
---

# Server pack

The user runs server work themselves, as Administrator in a remote desktop session.
Don't connect to a server by SSH, WinRM, a runner or any other route unless the user
says so for this task; a route that happens to work isn't permission. When the Hub has
an Agent job for the work, queue that instead: the user approves it with a passkey.

The server has no git, no `gh` and no checkout, so everything travels in one zip.

1. Build `<what>-pack.zip` in your scratch folder (see `IGNYTE_SCRATCH` in AGENTS.md), with `run.ps1` at
   its root and every file it uses, unchanged from their commit. Target Windows
   PowerShell 5.1. `run.ps1` starts with `$ErrorActionPreference = 'Stop'` and checks
   `$LASTEXITCODE` after each native tool, or a failed run exits 0 and the block below
   deletes the zip. It ends with one success line. A step that deletes or overwrites
   prints what it will change and waits for a typed confirmation. A secret is prompted
   for on the server, never put in the pack or the chat.
2. Parse every script locally under `powershell.exe`, run what you can, and say what you
   couldn't test.
3. Give the zip's path and SHA-256, and ask the user to copy it to `Downloads` on the
   named server.
4. Give this one block to paste into an elevated Windows PowerShell, and the success
   line to expect:

   ```powershell
   & {
       $ErrorActionPreference = 'Stop'
       $downloads = Join-Path $env:USERPROFILE 'Downloads'
       $zip = Join-Path $downloads '<what>-pack.zip'
       $work = Join-Path $downloads "<what>-pack-$([guid]::NewGuid().ToString('N').Substring(0, 8))"
       if ((Get-FileHash -Algorithm SHA256 $zip).Hash -ne '<SHA-256>') { throw 'The zip does not match its SHA-256. Copy it again.' }
       $done = $false
       try {
           Expand-Archive $zip $work
           Set-Location $work
           & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $work 'run.ps1')
           if ($LASTEXITCODE -ne 0) { throw "run.ps1 exited with $LASTEXITCODE." }
           $done = $true
       }
       finally {
           Set-Location $downloads
           # A file that just ran can stay locked for a few seconds.
           foreach ($i in 1..10) {
               Remove-Item $work -Recurse -Force -ErrorAction SilentlyContinue
               if (-not (Test-Path $work)) { break }
               Start-Sleep -Seconds 3
           }
           if ($done) { Remove-Item $zip -Force }
           Get-ChildItem $downloads -Filter '<what>-pack*' | ForEach-Object { Write-Warning "Still on the server: $($_.FullName)" }
       }
   }
   ```

   It keeps the zip after a failure so a second paste runs it again.
5. Read the output the user pastes back before you say it's done.

`run.ps1` removes what it creates outside its folder, such as scratch databases. When
something must stay, name each item and its path and give the block that removes it in
the same reply.

A check that only reads, or a fix of a few lines, needs no pack: give one block to
paste, and say when it only reads.
