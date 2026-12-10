$content = Get-Content 'PanQuest.html' -Raw
if ($content -match '(?s)<script>(.*?)</script>') {
    $js = $matches[1]
    # Write a test HTML file that loads this in an invisible headless mshta or checks with new Function()
    $testHtml = @"
<!DOCTYPE html>
<html>
<head>
<script>
window.errors = [];
window.onerror = function(msg, url, line, col, err) {
    window.errors.push(msg + ' at line ' + line + ':' + col);
};
</script>
</head>
<body>
<div id="authScreen" class="hidden"></div>
<div id="appShell" class="hidden"></div>
<div id="container"></div>
<script>
try {
$js
} catch(e) {
    window.errors.push('CATCH: ' + e.message + ' ' + (e.stack || ''));
}
if (window.errors.length) {
    document.title = 'ERROR:' + window.errors.join(' | ');
} else {
    document.title = 'OK';
}
</script>
</body>
</html>
"@
    Set-Content 'scratch/test_syntax.html' -Value $testHtml -Encoding UTF8
    Write-Output "Written scratch/test_syntax.html"
}
