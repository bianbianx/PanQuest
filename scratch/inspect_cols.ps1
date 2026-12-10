Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path "public/tocfl_vocab.xlsx").Path)

# Read shared strings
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

Write-Output "Total shared strings: $($sharedStrings.Count)"

# Let's inspect sheet1, sheet3, sheet7
$sheets = @('xl/worksheets/sheet1.xml', 'xl/worksheets/sheet3.xml', 'xl/worksheets/sheet7.xml')
foreach ($sName in $sheets) {
    $entry = $zip.GetEntry($sName)
    if ($entry) {
        [xml]$sXml = (New-Object System.IO.StreamReader($entry.Open())).ReadToEnd()
        Write-Output "=== $sName ==="
        $rows = $sXml.worksheet.sheetData.row | Select-Object -First 3
        foreach ($r in $rows) {
            $vals = @()
            foreach ($c in $r.c) {
                $val = $c.v
                if ($c.t -eq 's' -and $val -ne $null) {
                    $val = $sharedStrings[[int]$val]
                }
                $vals += "$($c.r): $val"
            }
            Write-Output "Row $($r.r): $($vals -join ' | ')"
        }
    }
}
$zip.Dispose()
