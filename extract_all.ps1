Add-Type -AssemblyName System.IO.Compression.FileSystem

$xlsxPath = 'C:\Users\hegoo\OneDrive\Desktop\Stuff-1\ScamWizards.xlsx'
$zip = [System.IO.Compression.ZipFile]::OpenRead($xlsxPath)

# Read workbook to get sheet names in order
$wbEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/workbook.xml' }
$wbReader = New-Object System.IO.StreamReader($wbEntry.Open())
$wbXml = [xml]$wbReader.ReadToEnd()
$wbReader.Close()
$wbNs = New-Object System.Xml.XmlNamespaceManager($wbXml.NameTable)
$wbNs.AddNamespace('x', 'http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$sheets = $wbXml.SelectNodes('//x:sheet', $wbNs)

# Read shared strings
$ssEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/sharedStrings.xml' }
$strings = @()
if ($ssEntry) {
    $ssReader = New-Object System.IO.StreamReader($ssEntry.Open())
    $ssXml = [xml]$ssReader.ReadToEnd()
    $ssReader.Close()
    $ssNs = New-Object System.Xml.XmlNamespaceManager($ssXml.NameTable)
    $ssNs.AddNamespace('x', 'http://schemas.openxmlformats.org/spreadsheetml/2006/main')
    $siNodes = $ssXml.SelectNodes('//x:si', $ssNs)
    foreach ($si in $siNodes) {
        $strings += ($si.SelectNodes('.//x:t', $ssNs) | ForEach-Object { $_.InnerText }) -join ''
    }
}

# Read each sheet
$sheetEntries = $zip.Entries | Where-Object { $_.FullName -match '^xl/worksheets/sheet\d+\.xml$' }
$sheetIndex = 0
foreach ($sheetEntry in ($sheetEntries | Sort-Object { [int]($_.FullName -replace '[^\d]','') })) {
    $sheetName = if ($sheetIndex -lt $sheets.Count) { $sheets[$sheetIndex].GetAttribute('name') } else { $sheetEntry.Name }
    Write-Output ""
    Write-Output "=== SHEET: $sheetName ==="
    $sheetReader = New-Object System.IO.StreamReader($sheetEntry.Open())
    $sheetXml = [xml]$sheetReader.ReadToEnd()
    $sheetReader.Close()
    $sNs = New-Object System.Xml.XmlNamespaceManager($sheetXml.NameTable)
    $sNs.AddNamespace('x', 'http://schemas.openxmlformats.org/spreadsheetml/2006/main')
    $rows = $sheetXml.SelectNodes('//x:row', $sNs)
    foreach ($row in $rows) {
        $cells = $row.SelectNodes('.//x:c', $sNs)
        $rowVals = @()
        foreach ($cell in $cells) {
            $vNode = $cell.SelectSingleNode('x:v', $sNs)
            $val = ''
            if ($vNode) {
                if ($cell.GetAttribute('t') -eq 's') {
                    $idx = [int]$vNode.InnerText
                    $val = if ($idx -lt $strings.Count) { $strings[$idx] } else { '' }
                } else {
                    $val = $vNode.InnerText
                }
            }
            $rowVals += $val
        }
        Write-Output ($rowVals -join "`t")
    }
    $sheetIndex++
}
$zip.Dispose()
