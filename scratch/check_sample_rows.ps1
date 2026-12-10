Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path "public/tocfl_vocab.xlsx").Path)

[xml]$wbXml = (New-Object System.IO.StreamReader($zip.GetEntry('xl/workbook.xml').Open())).ReadToEnd()
[xml]$relsXml = (New-Object System.IO.StreamReader($zip.GetEntry('xl/_rels/workbook.xml.rels').Open())).ReadToEnd()
$relMap = @{}
foreach ($rel in $relsXml.Relationships.Relationship) { $relMap[$rel.Id] = $rel.Target }

$ssEntry = $zip.GetEntry('xl/sharedStrings.xml')
$sharedStrings = @()
if ($ssEntry) {
    [xml]$ssXml = (New-Object System.IO.StreamReader($ssEntry.Open())).ReadToEnd()
    foreach ($si in $ssXml.sst.si) {
        if ($si.t) { $sharedStrings += $si.t }
        elseif ($si.r) { $sharedStrings += (($si.r | ForEach-Object { $_.t }) -join "") }
        else { $sharedStrings += "" }
    }
}

foreach ($sheet in $wbXml.workbook.sheets.sheet) {
    $sName = $sheet.name
    $rId = $sheet.'id'
    $target = $relMap[$rId]
    $entry = $zip.GetEntry("xl/$target")
    if ($entry) {
        [xml]$sXml = (New-Object System.IO.StreamReader($entry.Open())).ReadToEnd()
        Write-Output "========================================="
        Write-Output "SHEET: '$sName'"
        $rows = $sXml.worksheet.sheetData.row | Select-Object -First 3
        foreach ($r in $rows) {
            $cols = @()
            foreach ($c in $r.c) {
                $val = $c.v
                if ($c.t -eq 's' -and $val -ne $null) {
                    $val = $sharedStrings[[int]$val]
                } elseif ($c.is -and $c.is.t) {
                    $val = $c.is.t
                }
                $cols += "$($c.r): $val"
            }
            Write-Output "  Row $($r.r): $($cols -join '  |  ')"
        }
    }
}
$zip.Dispose()
