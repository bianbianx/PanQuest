$content = Get-Content 'PanQuest.html' -Raw

$checks = @(
    'TOCFL_EXPANDED_VOCAB_TUPLES',
    'pinyinToZhuyin',
    'normalizeTocflLevel',
    'Novice 1',
    'Novice 2',
    'N2_Stage2',
    'A1_Part2',
    'B1_Stage2',
    'B2_Stage2',
    'C1_Stage3'
)

foreach ($c in $checks) {
    Write-Output "Check '$c': $($content.Contains($c))"
}

$removed = @('xlsx.full.min.js', 'handleCcccXlsUpload', 'mergeImportedCcccRows', 'panquest_cccc_xls_rows', 'Import .xls', 'Import CCCC_Vocabulary_2022.xls')
foreach ($r in $removed) {
    Write-Output "Removed '$r': $(-not $content.Contains($r))"
}

if ($content -match '(?s)<script>(.*?)</script>') {
    $js = $matches[1]
    $openBraces = ($js.ToCharArray() | Where-Object { $_ -eq '{' }).Count
    $closeBraces = ($js.ToCharArray() | Where-Object { $_ -eq '}' }).Count
    $openBrackets = ($js.ToCharArray() | Where-Object { $_ -eq '[' }).Count
    $closeBrackets = ($js.ToCharArray() | Where-Object { $_ -eq ']' }).Count
    Write-Output "Braces: open=$openBraces, close=$closeBraces"
    Write-Output "Brackets: open=$openBrackets, close=$closeBrackets"
}
