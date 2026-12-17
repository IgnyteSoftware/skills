# Deletes items older than 14 days in C:\temp\agents and %TEMP%.
param([int]$Days = 14)
$cutoff = (Get-Date).AddDays(-$Days)
$log = Join-Path $PSScriptRoot 'purge.log'
$roots = @('C:\temp\agents', $env:TEMP) | Where-Object { $_ }
$never = @($env:USERPROFILE, $env:LOCALAPPDATA, $env:APPDATA, $env:SystemRoot) | Where-Object { $_ } | ForEach-Object { $_.TrimEnd('\') }

function Test-SafeRoot([string]$root) {
    if ($root -notmatch '^[A-Za-z]:\\') { return $null }
    $full = [IO.Path]::GetFullPath([Environment]::ExpandEnvironmentVariables($root))
    if ($full.TrimEnd('\') -eq [IO.Path]::GetPathRoot($full).TrimEnd('\')) { return $null }
    $full = $full.TrimEnd('\')
    if ($never | Where-Object { $_ -eq $full -or $_.StartsWith("$full\", [StringComparison]::OrdinalIgnoreCase) }) { return $null }
    # Enumerating through a junction or symlink would list, and then delete, the target's contents.
    for ($p = $full; $p -and $p -ne [IO.Path]::GetPathRoot($p); $p = Split-Path $p -Parent) {
        $item = Get-Item -LiteralPath $p -Force -ErrorAction SilentlyContinue
        if (-not $item -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) { return $null }
    }
    return $full
}

$removed = 0; $kept = 0
$seen = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
foreach ($root in $roots) {
    $full = Test-SafeRoot $root
    if (-not $full) {
        "{0:yyyy-MM-dd HH:mm} skipped root {1}" -f (Get-Date), $root | Out-File $log -Append
        continue
    }
    if (-not $seen.Add($full)) { continue }
    foreach ($item in Get-ChildItem -LiteralPath $full -Force) {
        # A folder's own date changes only when its direct children do, so check the newest file inside too.
        $newest = $item.LastWriteTime
        if ($item.PSIsContainer -and -not ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
            $scanErrors = $null
            $f = Get-ChildItem -LiteralPath $item.FullName -Recurse -Force -File -ErrorAction SilentlyContinue -ErrorVariable scanErrors | Sort-Object LastWriteTime -Descending | Select-Object -First 1
            if ($scanErrors) { $kept++; continue }
            if ($f -and $f.LastWriteTime -gt $newest) { $newest = $f.LastWriteTime }
        }
        if ($newest -ge $cutoff) { continue }
        try { Remove-Item -LiteralPath $item.FullName -Recurse -Force -ErrorAction Stop; $removed++ }
        catch { $kept++ }
    }
}
"{0:yyyy-MM-dd HH:mm} removed={1} kept-unreadable-or-in-use={2}" -f (Get-Date), $removed, $kept | Out-File $log -Append
