# Applies this checkout's skills to Codex CLI and Antigravity on this PC.
# Claude Code reads the checkout directly, so it needs no step here.
$ErrorActionPreference = 'Stop'
# Robocopy returns 1 after a good copy, so a nonzero native exit code must not stop the script.
$PSNativeCommandUseErrorActionPreference = $false
$repo = Split-Path $PSScriptRoot -Parent
$failed = @()

if (Get-Command codex -ErrorAction SilentlyContinue) {
    # Codex keeps its own copy of the plugin. Installing it again refreshes that copy.
    codex plugin add ignyte@ignyte-software
    if ($LASTEXITCODE) { $failed += 'Codex: codex plugin add failed. Add the marketplace first, as the README says.' }
} else {
    'Skipped Codex: the codex command was not found.'
}

$gemini = Join-Path $HOME '.gemini'
$profiles = @()
if (Test-Path $gemini -PathType Container) {
    $profiles += $gemini
}
$provider = Join-Path $HOME '.t3\userdata\providers\antigravity'
if (Test-Path $provider -PathType Container) {
    foreach ($profile in Get-ChildItem -LiteralPath $provider -Directory) {
        if (Test-Path (Join-Path $profile.FullName 'antigravity-acp') -PathType Container) {
            $profiles += $profile.FullName
        }
    }
}
if (-not $profiles) { 'Skipped Antigravity: no profiles found.' }
foreach ($root in $profiles) {
    try {
        $plugin = Join-Path $root 'config\plugins\ignyte'
        $dst = Join-Path $plugin 'skills'
        # robocopy /MIR deletes through a link anywhere on the destination path, so refuse to run on one.
        for ($p = $dst; $p -and $p -ne $HOME; $p = Split-Path -LiteralPath $p) {
            $item = Get-Item -LiteralPath $p -Force -ErrorAction SilentlyContinue
            if ($item -and ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
                throw "$p is a link. Remove only the link with 'cmd /c rmdir', then run this again."
            }
        }
        New-Item -ItemType Directory -Force $plugin | Out-Null
        robocopy (Join-Path $repo 'plugins\ignyte\skills') $dst /MIR /XJ /NFL /NDL /NJH /NJS /NP | Out-Null
        if ($LASTEXITCODE -ge 8) { throw "robocopy failed with exit code $LASTEXITCODE" }
        # Antigravity silently drops a rules/*.md file that has no frontmatter, so the
        # instructions go in its always-on global file instead.
        if ($root -eq $gemini) {
            Copy-Item (Join-Path $repo 'shared\instructions\AGENTS.md') (Join-Path $gemini 'AGENTS.md') -Force
            Remove-Item (Join-Path $plugin 'rules\AGENTS.md') -ErrorAction SilentlyContinue
        }
        $manifest = Join-Path $plugin 'plugin.json'
        if (-not (Test-Path $manifest)) {
            '{ "name": "ignyte", "author": "Ignyte Software", "repository": "https://github.com/IgnyteSoftware/skills" }' | Set-Content $manifest
        }
        "Copied $((Get-ChildItem $dst -Directory).Count) skills to Antigravity at $root"
    } catch {
        $failed += "Antigravity: $($_.Exception.Message)"
    }
}

foreach ($installed in (Join-Path $HOME '.claude\CLAUDE.md'), (Join-Path $HOME '.codex\AGENTS.md')) {
    try {
        if (-not (Test-Path (Split-Path $installed -Parent))) { continue }
        $shared = @(Get-Content (Join-Path $repo 'shared\instructions\AGENTS.md') | ForEach-Object { $_.Trim() } | Where-Object { $_ })
        $have = @(if (Test-Path $installed -PathType Leaf) { Get-Content $installed | ForEach-Object { $_.Trim() } })
        $missing = @($shared | Where-Object { $have -cnotcontains $_ })
        if ($missing) {
            Write-Warning "$installed is missing $($missing.Count) lines of shared\instructions\AGENTS.md. Copy it again, keeping your own additions." -WarningAction Continue
        }
    } catch {
        Write-Warning "Could not compare $installed with shared\instructions\AGENTS.md: $($_.Exception.Message)" -WarningAction Continue
    }
}

try {
    $scratch = 'C:\temp\agents'
    for ($p = $scratch; $p -and $p -ne [IO.Path]::GetPathRoot($p); $p = Split-Path $p -Parent) {
        $pItem = Get-Item -LiteralPath $p -Force -ErrorAction SilentlyContinue
        if ($pItem -and ($pItem.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
            throw "$p is a link or junction; refusing to register scratch purge on it."
        }
    }
    New-Item -ItemType Directory -Force $scratch | Out-Null
    $scratchItem = Get-Item -LiteralPath $scratch -Force
    if ($scratchItem.Attributes -band [IO.FileAttributes]::ReparsePoint) {
        throw "$scratch is a link or junction; refusing to register scratch purge on it."
    }
    $probe = Join-Path $scratch ".write-test-$([guid]::NewGuid())"
    [IO.File]::Open($probe, [IO.FileMode]::CreateNew).Dispose()
    Remove-Item -LiteralPath $probe

    $purgeDir = Join-Path $env:LOCALAPPDATA 'Ignyte\scratch-purge'
    New-Item -ItemType Directory -Force $purgeDir | Out-Null
    $purgeSource = Join-Path $PSScriptRoot 'purge-scratch.ps1'
    $staged = Join-Path $purgeDir ".purge-scratch-$([guid]::NewGuid().ToString('N')).tmp"
    $purge = $null
    try {
        Copy-Item -LiteralPath $purgeSource -Destination $staged -Force
        $purgeFullHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $staged).Hash
        $purgeHash = $purgeFullHash.Substring(0, 8).ToLowerInvariant()
        $purge = Join-Path $purgeDir "purge-scratch-$purgeHash.ps1"
        $haveValid = (Test-Path -LiteralPath $purge -PathType Leaf) -and ((Get-FileHash -Algorithm SHA256 -LiteralPath $purge).Hash -eq $purgeFullHash)
        if (-not $haveValid) {
            try {
                [IO.File]::Move($staged, $purge)
            } catch [IO.IOException] {
                if (-not (Test-Path -LiteralPath $purge -PathType Leaf) -or ((Get-FileHash -Algorithm SHA256 -LiteralPath $purge).Hash -ne $purgeFullHash)) {
                    try {
                        [IO.File]::Replace($staged, $purge, [NullString]::Value)
                    } catch [IO.FileNotFoundException] {
                        [IO.File]::Move($staged, $purge)
                    }
                }
            }
        }
    } finally {
        if (Test-Path -LiteralPath $staged) { Remove-Item -LiteralPath $staged -Force -ErrorAction SilentlyContinue }
    }
    $action = New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\conhost.exe" -Argument "--headless powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File `"$purge`""
    $trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At 3am
    $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Hours 1)
    Register-ScheduledTask -TaskName 'Purge scratch and temp' -Action $action -Trigger $trigger -Settings $settings -Force `
        -Description "Deletes items older than 14 days in C:\temp\agents and %TEMP%. Installed by the skills repo's update-agents.ps1." | Out-Null

    $oldScratch = [Environment]::GetEnvironmentVariable('IGNYTE_SCRATCH', 'User')
    if ($oldScratch) {
        [Environment]::SetEnvironmentVariable('IGNYTE_SCRATCH', $null, 'User')
        $oldFull = try { [IO.Path]::GetFullPath($oldScratch).TrimEnd('\') } catch { $oldScratch.TrimEnd('\') }
        if (-not $oldFull.Equals($scratch, [StringComparison]::OrdinalIgnoreCase)) {
            "Removed legacy IGNYTE_SCRATCH ($oldScratch); inspect and remove any obsolete agent scratch there if needed, and recopy AGENTS.md."
        }
    }
    "Scratch folder: $scratch (purged weekly with %TEMP%)"
} catch {
    $failed += "Scratch: $($_.Exception.Message)"
}

if ($failed) {
    $failed | ForEach-Object { Write-Error $_ -ErrorAction Continue }
    exit 1
}
exit 0
