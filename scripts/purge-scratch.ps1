# Deletes items older than 14 days in the agent scratch folder and %TEMP%.
# update-agents.ps1 copies this file and runs it weekly as the "Purge scratch and temp" task.
param([int]$Days = 14)
$cutoff = (Get-Date).AddDays(-$Days)
$log = Join-Path $PSScriptRoot 'purge.log'
$scratch = [Environment]::GetEnvironmentVariable('IGNYTE_SCRATCH', 'User')
$roots = @($scratch, [IO.Path]::GetTempPath()) | Where-Object { $_ }
$never = @($env:USERPROFILE, $env:LOCALAPPDATA, $env:APPDATA, $env:SystemRoot) | Where-Object { $_ } | ForEach-Object { $_.TrimEnd('\') }
$removed = 0; $inUse = 0
foreach ($root in $roots) {
    $full = if ($root -match '^[A-Za-z]:\\[^\\]') { [IO.Path]::GetFullPath($root).TrimEnd('\') }
    $guarded = $never | Where-Object { $full -and ($_ -eq $full -or $_.StartsWith("$full\", [StringComparison]::OrdinalIgnoreCase)) }
    if (-not $full -or $guarded -or -not (Test-Path -LiteralPath $full)) {
        "{0:yyyy-MM-dd HH:mm} skipped root {1}" -f (Get-Date), $root | Out-File $log -Append
        continue
    }
    foreach ($item in Get-ChildItem -LiteralPath $full -Force) {
        # A folder's own date changes only when its direct children do, so check the newest file inside too.
        $newest = $item.LastWriteTime
        if ($item.PSIsContainer) {
            $f = Get-ChildItem -LiteralPath $item.FullName -Recurse -Force -File -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1
            if ($f -and $f.LastWriteTime -gt $newest) { $newest = $f.LastWriteTime }
        }
        if ($newest -ge $cutoff) { continue }
        try { Remove-Item -LiteralPath $item.FullName -Recurse -Force -ErrorAction Stop; $removed++ }
        catch { $inUse++ }
    }
}
"{0:yyyy-MM-dd HH:mm} removed={1} in-use={2}" -f (Get-Date), $removed, $inUse | Out-File $log -Append
