$content = Get-Content 'PanQuest.html' -Raw
Write-Output "Total file length: $($content.Length) characters"

if ($content -match '(?s)<script>(.*?)</script>') {
    $js = $matches[1]
    Write-Output "JS block length: $($js.Length) characters"
    
    $openBraces = ($js.ToCharArray() | Where-Object { $_ -eq '{' }).Count
    $closeBraces = ($js.ToCharArray() | Where-Object { $_ -eq '}' }).Count
    Write-Output "Braces: open=$openBraces, close=$closeBraces"

    $openParens = ($js.ToCharArray() | Where-Object { $_ -eq '(' }).Count
    $closeParens = ($js.ToCharArray() | Where-Object { $_ -eq ')' }).Count
    Write-Output "Parens: open=$openParens, close=$closeParens"

    $openBrackets = ($js.ToCharArray() | Where-Object { $_ -eq '[' }).Count
    $closeBrackets = ($js.ToCharArray() | Where-Object { $_ -eq ']' }).Count
    Write-Output "Brackets: open=$openBrackets, close=$closeBrackets"
    
    if ($openBraces -eq $closeBraces -and $openParens -eq $closeParens -and $openBrackets -eq $closeBrackets) {
        Write-Output "SUCCESS: All delimiters are perfectly balanced!"
    } else {
        Write-Output "WARNING: Delimiter mismatch detected!"
    }
}
