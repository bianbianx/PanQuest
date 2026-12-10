$edgePaths = @(
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe",
    'C:\Program Files\Google\Chrome\Application\chrome.exe',
    'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe'
)

$browser = $null
foreach ($p in $edgePaths) {
    if (Test-Path $p) {
        $browser = $p
        break
    }
}

if ($browser) {
    Write-Output "Browser found: $browser"
    $fileUrl = "file:///" + ((Resolve-Path "PanQuest.html").Path.Replace('\', '/'))
    Write-Output "Testing with $fileUrl"
    $dom = & $browser --headless --dump-dom $fileUrl
    Write-Output "DOM Length: $($dom.Length) characters"
    if ($dom -match 'PanQuest') {
        Write-Output "SUCCESS: DOM rendered containing PanQuest!"
    }
} else {
    Write-Output "No Chromium browser found on expected paths"
}
