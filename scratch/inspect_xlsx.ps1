Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path "public/tocfl_vocab.xlsx").Path)
$wbEntry = $zip.GetEntry('xl/workbook.xml')
$stream = $wbEntry.Open()
$reader = New-Object System.IO.StreamReader($stream)
$wbXml = $reader.ReadToEnd()
$reader.Close()
$stream.Close()

Write-Output "=== WORKBOOK XML ==="
Write-Output $wbXml

# Also inspect first few lines or sheet1
$sheet1 = $zip.GetEntry('xl/worksheets/sheet1.xml')
if ($sheet1) {
    Write-Output "=== SHEET 1 FOUND ==="
}
$zip.Dispose()
