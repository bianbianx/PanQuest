$content = Get-Content 'PanQuest.html' -Raw -Encoding UTF8
$lines = $content -split "`n"
$inScript = $false
$depth = 0
$lastZeroLine = 0

for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    if ($line -match '<script>') { $inScript = $true; continue }
    if ($line -match '</script>') { break }
    if (-not $inScript) { continue }

    # Count braces outside obvious single-line comments
    $clean = $line -replace '//.*$', ''
    $opens = ([regex]::Matches($clean, '\{')).Count
    $closes = ([regex]::Matches($clean, '\}')).Count
    $depth += ($opens - $closes)
    if ($depth -eq 0) { $lastZeroLine = $i + 1 }
}

Write-Output "Final script brace depth: $depth (last balanced at line $lastZeroLine)"
