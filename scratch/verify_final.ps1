$content = Get-Content 'PanQuest.html' -Raw
Write-Output "PanQuest.html size: $($content.Length) bytes"

# Check key functions and patterns exist
$checks = @(
    'loadTocflVocabWorkbook',
    'mapSheetToTocflLevel',
    'autoLoadTocflVocabExcel',
    'handleCcccXlsUpload',
    'buildFlashcardDeck',
    'renderCurriculumView',
    'renderCoursesView',
    'renderFlashcardsView',
    'renderDictionaryView',
    'getFilteredDictionary',
    'Novice 1',
    'Novice 2',
    'Level 1',
    'Level 2',
    'Level 3',
    'Level 4',
    'Level 5'
)

foreach ($c in $checks) {
    $found = $content.Contains($c)
    Write-Output "Check '$c': $found"
}

# Verify that no old "Zhong" or "app.zhongchinese.com" exist
$badPatterns = @('app.zhongchinese.com', 'zhongchinese')
foreach ($b in $badPatterns) {
    $found = $content.IndexOf($b, [System.StringComparison]::OrdinalIgnoreCase)
    Write-Output "Disallowed '$b' present: $($found -ge 0)"
}
