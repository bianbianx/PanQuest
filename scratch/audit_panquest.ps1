$content = Get-Content 'PanQuest.html' -Raw -Encoding UTF8

if ($content -match '(?s)<script>(.*?)</script>') {
    $js = $matches[1]
} else {
    Write-Output "ERROR: Could not find <script> block"
    exit 1
}

$declaredFuncs = [regex]::Matches($js, '(?:async\s+)?function\s+([a-zA-Z0-9_]+)\s*\(') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
Write-Output "Declared functions count: $($declaredFuncs.Count)"

$handlerMatches = [regex]::Matches($content, 'on(?:click|input|change|keydown|submit|mousedown|mousemove|mouseup|touchstart|touchmove|touchend)="([^"]+)"')
$missingFuncs = @()
$calledFuncs = @()
$builtins = @('if', 'for', 'while', 'switch', 'catch', 'event', 'stopPropagation', 'preventDefault', 'parseInt', 'parseFloat', 'String', 'Number', 'Boolean', 'getElementById', 'replace')
foreach ($m in $handlerMatches) {
    $code = $m.Groups[1].Value
    $fnMatches = [regex]::Matches($code, '\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(')
    foreach ($fm in $fnMatches) {
        $fn = $fm.Groups[1].Value
        if ($fn -notin $builtins) {
            $calledFuncs += $fn
            if ($fn -notin $declaredFuncs) {
                $missingFuncs += "$fn (in: $code)"
            }
        }
    }
}
Write-Output "Missing handler functions: $($missingFuncs.Count)"
$missingFuncs | Sort-Object -Unique | ForEach-Object { Write-Output "  MISSING: $_" }

$leftovers = @('XLSX', 'xlsx', 'handleCcccXlsUpload', 'mergeImportedCcccRows', 'panquest_cccc_xls_rows')
foreach ($l in $leftovers) {
    $m = [regex]::Matches($content, "\b$l\b")
    Write-Output "Leftover '$l': $($m.Count)"
}

$courseVocab = @()
$vocabMatches = [regex]::Matches($js, "vocab:\s*\[([^\]]+)\]")
foreach ($vm in $vocabMatches) {
    $words = [regex]::Matches($vm.Groups[1].Value, "'([^']+)'") | ForEach-Object { $_.Groups[1].Value }
    $courseVocab += $words
}
$courseVocab = $courseVocab | Sort-Object -Unique
$missingVocab = @()
foreach ($w in $courseVocab) {
    if (-not ($js -match "char:\s*'$w'" -or $js -match "\['$w',")) {
        $missingVocab += $w
    }
}
Write-Output "Course vocab words checked: $($courseVocab.Count) | Missing: $($missingVocab.Count)"
if ($missingVocab.Count -gt 0) {
    Write-Output "  MISSING VOCAB: $($missingVocab -join ', ')"
}

$openBraces = ($js.ToCharArray() | Where-Object { $_ -eq '{' }).Count
$closeBraces = ($js.ToCharArray() | Where-Object { $_ -eq '}' }).Count
Write-Output "Braces: open=$openBraces, close=$closeBraces"
