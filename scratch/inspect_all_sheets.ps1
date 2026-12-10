Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path "public/tocfl_vocab.xlsx").Path)

# Get sheet mapping from workbook.xml and workbook.xml.rels
[xml]$wbXml = (New-Object System.IO.StreamReader($zip.GetEntry('xl/workbook.xml').Open())).ReadToEnd()
[xml]$relsXml = (New-Object System.IO.StreamReader($zip.GetEntry('xl/_rels/workbook.xml.rels').Open())).ReadToEnd()

$relMap = @{}
foreach ($rel in $relsXml.Relationships.Relationship) {
    $relMap[$rel.Id] = $rel.Target
}

# Shared strings
$ssEntry = $zip.GetEntry('xl/sharedStrings.xml')
$sharedStrings = @()
if ($ssEntry) {
    [xml]$ssXml = (New-Object System.IO.StreamReader($ssEntry.Open())).ReadToEnd()
    foreach ($si in $ssXml.sst.si) {
        if ($si.t) {
            $sharedStrings += $si.t
        } elseif ($si.r) {
            $t = ($si.r | ForEach-Object { $_.t }) -join ""
            $sharedStrings += $t
        } else {
            $sharedStrings += ""
        }
    }
}

foreach ($sheet in $wbXml.workbook.sheets.sheet) {
    $sName = $sheet.name
    $rId = $sheet.'id'
    $target = $relMap[$rId]
    $path = "xl/$target"
    $entry = $zip.GetEntry($path)
    if ($entry) {
        [xml]$sXml = (New-Object System.IO.StreamReader($entry.Open())).ReadToEnd()
        $row1 = $sXml.worksheet.sheetData.row | Select-Object -First 1
        $headers = @()
        if ($row1) {
            foreach ($c in $row1.c) {
                $val = $c.v
                if ($c.t -eq 's' -and $val -ne $null) {
                    $val = $sharedStrings[[int]$val]
                }
                $headers += "$($c.r): $val"
            }
        }
        $rowCount = ($sXml.worksheet.sheetData.row).Count
        Write-Output "Sheet: '$sName' ($path) - Rows: $rowCount | Headers: $($headers -join ' , ')"
    }
}

$zip.Dispose()
