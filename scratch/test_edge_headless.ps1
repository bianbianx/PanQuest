$browser = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$fileUrl = "file:///" + ((Resolve-Path "PanQuest.html").Path.Replace('\', '/'))
$output = & $browser --headless=new --disable-gpu --dump-dom $fileUrl 2>&1
Write-Output "Output lines: $($output.Count)"
$matched = $output | Select-String "WORDS MASTERED|PanQuest|Curriculum"
Write-Output "Matched lines:"
$matched | Select-Object -First 5
