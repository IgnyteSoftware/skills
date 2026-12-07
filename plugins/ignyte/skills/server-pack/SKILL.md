---
name: server-pack
description: Use when something must run on an Ignyte Windows server such as IGNYTESERVER2, when the user asks for a pack or a script to run on one, or when you could reach one yourself by SSH, WinRM or a runner.
---

# Server pack

You have no session on an Ignyte Windows server. The user runs server work themselves, as
Administrator in a remote desktop session. Do not connect to a server by SSH, WinRM, a
runner or any other route, and do not set one up, unless the user says so for this
task. A route that happens to work is not permission. A Hub Agent job is different:
you queue it and the user approves it with a passkey, so use one when the Hub has an
operation for the work.

The server has no git, no `gh` and no checkout, so everything a run needs travels in
one zip, the pack.

1. Build `<what>-pack.zip` in a temp folder outside the repository. It holds a
   `run.ps1` at the zip's root, and every script and file `run.ps1` uses, taken
   unchanged from the commit they belong to. Write for Windows PowerShell 5.1, which is
   what the server has. `run.ps1` starts with `$ErrorActionPreference = 'Stop'` and
   checks `$LASTEXITCODE` after each native tool. Without that a failed run exits 0,
   and the block below deletes the zip as if it had worked. `run.ps1` runs with the
   unpacked folder as its working directory, and ends with one line that states
   success. A step that deletes or overwrites
   first prints what it will change and waits for the user to type a confirmation. A
   script that needs a secret prompts for it on the server; a secret never goes in the
   pack or the chat.
2. Run what you can on your own machine under `powershell.exe`, at least a parse of
   every script. A failure on the server costs the user a round trip. Say what you
   could not test.
3. Give the user the zip's path and SHA-256, and ask them to copy it to their
   `Downloads` folder on the server, which you name.
4. Give one block to paste into an elevated Windows PowerShell there, and the success
   line to expect. The user wants one paste that checks, runs and cleans up, not a
   walkthrough:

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

   The block removes the unpacked folder every time, and the zip after a success. It
   keeps the zip after a failure so that a second paste runs it again.
5. The user pastes the output back. Read it before you say the work is done.

`run.ps1` also removes what it creates outside that folder and does not need
afterwards, such as scratch databases and staging copies. When something must stay,
for a way back or a second run, name each item and its path in your reply and give the
block that removes it in the same reply. Leftovers with a cleanup promised for later
have stayed on the server.

A check that only reads, or a fix of a few lines, needs no pack. Give it as one block
to paste, and say that it only reads when that is true.

Report what ran, what the output showed, and every path the work left on the server.
